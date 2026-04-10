import torch
import torch.nn as nn
import torchvision.models as models
import torchvision.transforms as transforms
from fastapi import FastAPI, UploadFile, File, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from PIL import Image
from io import BytesIO
import cv2
import numpy as np
import tempfile
import os

NUM_CLASSES = 33
UNKNOWN_THRESHOLD = 0.60
VIDEO_FRAME_STEP = 30
MIN_GREEN_RATIO = 0.03

CLASS_NAMES = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___Cedar_apple_rust',
    'Apple___healthy',
    'Cherry_(including_sour)___Powdery_mildew',
    'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight',
    'Corn_(maize)___healthy',
    'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)',
    'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    'Grape___healthy',
    'Peach___Bacterial_spot',
    'Peach___healthy',
    'Pepper,_bell___Bacterial_spot',
    'Pepper,_bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Strawberry___Leaf_scorch',
    'Strawberry___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot',
    'Tomato___Spider_mites Two-spotted_spider_mite',
    'Tomato___Target_Spot',
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
    'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy'
]

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")


class CNNModel(nn.Module):
    def __init__(self):
        super(CNNModel, self).__init__()

        self.conv_layers = nn.Sequential(
            nn.Conv2d(3, 32, 3),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(32, 64, 3),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(64, 128, 3),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(128, 256, 3),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(256, 512, 3),
            nn.ReLU(),
            nn.MaxPool2d(2),
        )

        self.fc_layers = nn.Sequential(
            nn.Flatten(),
            nn.Linear(512 * 6 * 6, 256),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(256, NUM_CLASSES)
        )

    def forward(self, x):
        x = self.conv_layers(x)
        x = self.fc_layers(x)
        return x


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RESNET_MODEL_PATH = os.path.join(BASE_DIR, "./models/model_resnet50.pth")
CNN_MODEL_PATH = os.path.join(BASE_DIR, "./models/model_v1.pth")

model = None


def _build_resnet50_model():
    resnet_model = models.resnet50(weights=None)
    resnet_model.fc = nn.Linear(resnet_model.fc.in_features, NUM_CLASSES)
    return resnet_model


model_loaded = False

for model_path in [RESNET_MODEL_PATH, CNN_MODEL_PATH]:
    if not os.path.exists(model_path):
        continue

    checkpoint = torch.load(model_path, map_location=device)
    if isinstance(checkpoint, dict) and "model_state_dict" in checkpoint:
        checkpoint = checkpoint["model_state_dict"]

    # Auto-detect whether saved weights belong to old CNN or ResNet.
    if any(key.startswith("conv_layers") for key in checkpoint.keys()):
        model = CNNModel()
        model.load_state_dict(checkpoint)
        print(f"Loaded CNNModel weights from {os.path.basename(model_path)}")
        model_loaded = True
        break

    if any(key.startswith("layer1") or key.startswith("fc.") for key in checkpoint.keys()):
        model = _build_resnet50_model()
        model.load_state_dict(checkpoint)
        print(f"Loaded ResNet50 weights from {os.path.basename(model_path)}")
        model_loaded = True
        break

if not model_loaded:
    # Fallback to ResNet50 only when no compatible weights are present.
    model = _build_resnet50_model()
    print("Warning: No compatible model checkpoint found. Using untrained ResNet50.")

model.to(device)
model.eval()

transform = transforms.Compose([
    transforms.Resize((256, 256)),
    transforms.ToTensor(),
])

app = FastAPI()

# ✅ CORS FIX
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_middleware(SlowAPIMiddleware)


def to_readable_label(raw_label: str) -> str:
    return raw_label.replace("___", " - ").replace("_", " ")


def get_reason_and_solution(class_label: str):
    if class_label.endswith("___healthy"):
        return {
            "reason": "No visible disease symptoms detected in the uploaded sample.",
            "solution": "Continue normal irrigation, nutrition, and weekly crop monitoring."
        }

    if "___" in class_label:
        crop_name, disease_name = class_label.split("___", 1)
    else:
        crop_name, disease_name = "Plant", class_label

    crop_name = crop_name.replace("_", " ").replace(",", "")
    disease_name = disease_name.replace("_", " ")

    return {
        "reason": f"Likely infection pattern detected for {disease_name} on {crop_name}.",
        "solution": "Isolate affected leaves, maintain field hygiene, avoid overwatering, and consult a local agronomist for crop-specific fungicide or treatment schedule."
    }


def build_prediction_result(predicted_idx: int, confidence: float):
    if confidence < UNKNOWN_THRESHOLD:
        return {
            "class": "Unknown_Disease",
            "confidence": confidence,
            "reason": "The uploaded sample appears outside trained dataset classes or has low confidence.",
            "solution": "Upload a clearer image/video frame of a single leaf or consult an agriculture expert for manual diagnosis.",
            "alert": True
        }

    class_label = CLASS_NAMES[predicted_idx]
    details = get_reason_and_solution(class_label)

    return {
        "class": class_label,
        "class_name": to_readable_label(class_label),
        "confidence": confidence,
        "reason": details["reason"],
        "solution": details["solution"],
        "alert": False
    }


def is_leaf_like_image(pil_image: Image.Image) -> bool:
    # Basic heuristic: a plant leaf image typically has a minimum green pixel ratio.
    rgb_array = np.array(pil_image.convert("RGB"))
    hsv_array = cv2.cvtColor(rgb_array, cv2.COLOR_RGB2HSV)

    lower_green = np.array([25, 30, 20])
    upper_green = np.array([95, 255, 255])
    green_mask = cv2.inRange(hsv_array, lower_green, upper_green)

    green_ratio = float(np.count_nonzero(green_mask)) / float(green_mask.size)
    return green_ratio >= MIN_GREEN_RATIO

@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={"detail": "Rate limit exceeded"}
    )

def read_image(data):
    image = Image.open(BytesIO(data)).convert("RGB")
    image = transform(image)
    image = image.unsqueeze(0)
    return image.to(device)


def predict_from_tensor(image_tensor: torch.Tensor, force_unknown: bool = False):
    if force_unknown:
        return {
            "class": "Unknown_Disease",
            "confidence": 0.0,
            "reason": "Image does not appear to contain a clear plant leaf from the trained crop classes.",
            "solution": "Upload a clear close-up of a single crop leaf on a plain background.",
            "alert": True
        }

    with torch.no_grad():
        outputs = model(image_tensor)
        probs = torch.softmax(outputs, dim=1)
        confidence, predicted = torch.max(probs, 1)

    return build_prediction_result(predicted.item(), float(confidence.item()))

@app.post("/predict")
@limiter.limit("5/minute")
async def predict(request: Request, file: UploadFile = File(...)):
    image_bytes = await file.read()
    pil_image = Image.open(BytesIO(image_bytes)).convert("RGB")
    image_tensor = transform(pil_image).unsqueeze(0).to(device)

    force_unknown = not is_leaf_like_image(pil_image)
    return predict_from_tensor(image_tensor, force_unknown=force_unknown)


@app.post("/predict-video")
@limiter.limit("2/minute")
async def predict_video(request: Request, file: UploadFile = File(...)):
    video_bytes = await file.read()

    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as temp_video:
        temp_video.write(video_bytes)
        temp_video_path = temp_video.name

    cap = cv2.VideoCapture(temp_video_path)
    frame_index = 0
    sampled_predictions = []

    while True:
        success, frame = cap.read()
        if not success:
            break

        if frame_index % VIDEO_FRAME_STEP == 0:
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            pil_image = Image.fromarray(rgb_frame)
            image_tensor = transform(pil_image).unsqueeze(0).to(device)
            force_unknown = not is_leaf_like_image(pil_image)
            result = predict_from_tensor(image_tensor, force_unknown=force_unknown)
            result["frame_number"] = frame_index
            sampled_predictions.append(result)

        frame_index += 1

    cap.release()
    os.remove(temp_video_path)

    if len(sampled_predictions) == 0:
        return JSONResponse(
            status_code=400,
            content={"detail": "No frames could be extracted from uploaded video."}
        )

    return {
        "total_frames": frame_index,
        "sampled_frames": len(sampled_predictions),
        "predictions": sampled_predictions
    }