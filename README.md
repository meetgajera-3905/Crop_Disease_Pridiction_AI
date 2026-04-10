# Crop Disease Prediction AI

Deep learning project for crop disease classification with:

- ResNet50 training pipeline (GPU-supported)
- FastAPI backend for image and video inference
- Next.js frontend for prediction and disease guidance

## Project Structure

```text
Crop_Disease_Pridiction_AI/
	Backend/
		dataset/
		models/
			model_v1.pth                # old CNN weights (fallback)
			model_resnet50.pth          # trained ResNet50 weights (primary)
			class_names.json
		training/
			trainModel.ipynb
			train_resnet50.py
		server.py
		requirements.txt
	frontend/
		src/app/prediction/page.tsx
```

## Features

- Image prediction endpoint
- Video prediction endpoint (frame sampling + per-frame prediction)
- Unknown/out-of-class alert support
- Disease reason and solution in response
- Leaf-likeness filter to reject non-leaf inputs (face/building type images)

## Backend Setup

From project root:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r Backend\requirements.txt
pip install numpy opencv-python
```

## GPU Training (ResNet50)

If you want GPU training, install CUDA PyTorch in the same `.venv`:

```powershell
.venv\Scripts\python.exe -m pip install --upgrade torch torchvision --index-url https://download.pytorch.org/whl/cu128
```

Check GPU availability:

```powershell
.venv\Scripts\python.exe -c "import torch; print(torch.__version__, torch.cuda.is_available(), torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'No GPU')"
```

Run ResNet50 training:

```powershell
cd Backend\training
..\..\.venv\Scripts\python.exe -u train_resnet50.py --epochs 15 --batch-size 32 --num-workers 2 --save-path ../models/model_resnet50.pth
```

After training, these files should exist:

- `Backend/models/model_resnet50.pth`
- `Backend/models/class_names.json`

## Run Backend API

Run from project root:

```powershell
.venv\Scripts\python.exe -m uvicorn --app-dir Backend server:app --host 127.0.0.1 --port 8001
```

Notes:

- `server.py` loads `model_resnet50.pth` first.
- If ResNet weights are missing, it falls back to `model_v1.pth` (old CNN).

## API Endpoints

- `POST /predict`
	- Input: image file (`multipart/form-data`, key: `file`)
	- Output: class, confidence, reason, solution, alert

- `POST /predict-video`
	- Input: video file (`multipart/form-data`, key: `file`)
	- Output: predictions for sampled frames with same fields

Open docs at:

```text
http://127.0.0.1:8001/docs
```

## Run Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

Important:

- If backend runs on `8001`, frontend prediction API calls should target `http://127.0.0.1:8001`.

## Output Format

Each prediction returns:

- Predicted class name
- Confidence score
- Disease reason
- Suggested solution
- Alert flag for unknown/out-of-class conditions