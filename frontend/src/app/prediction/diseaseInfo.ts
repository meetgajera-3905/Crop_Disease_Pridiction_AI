export interface DiseaseInfo {
  class_name: string;
  disease_reason: string;
  suggested_solution: string;
}

export const diseaseMapping: Record<string, DiseaseInfo> = {
  'Apple___Apple_scab': {
    class_name: 'Apple - Apple Scab',
    disease_reason: 'Fungal infection caused by Venturia inaequalis. Thrives in wet, humid conditions during spring.',
    suggested_solution: 'Apply fungicides during early spring growth. Rake and destroy fallen leaves to reduce overwintering spores.',
  },
  'Apple___Black_rot': {
    class_name: 'Apple - Black Rot',
    disease_reason: 'Fungal disease caused by Botryosphaeria obtusa. Enters through wounds or dead wood.',
    suggested_solution: 'Prune out dead or diseased wood. Remove mummified fruit and apply preventative fungicide sprays.',
  },
  'Apple___Cedar_apple_rust': {
    class_name: 'Apple - Cedar Apple Rust',
    disease_reason: 'Fungal disease caused by Gymnosporangium juniperi-virginianae. Requires juniper trees as an alternate host.',
    suggested_solution: 'Remove nearby cedar/juniper hosts if possible. Apply protective fungicide sprays when galls on cedars begin to swell.',
  },
  'Apple___healthy': {
    class_name: 'Apple - Healthy',
    disease_reason: 'No disease indicators detected. Foliage appears vibrant with normal structure.',
    suggested_solution: 'Maintain standard watering and fertilization protocols. Continue routing monitoring.',
  },
  'Cherry_(including_sour)___Powdery_mildew': {
    class_name: 'Cherry - Powdery Mildew',
    disease_reason: 'Fungal infection by Podosphaera clandestina. Favored by high humidity and moderate temperatures.',
    suggested_solution: 'Apply sulfur or horticultural oil sprays. Ensure good air circulation through proper pruning.',
  },
  'Cherry_(including_sour)___healthy': {
    class_name: 'Cherry - Healthy',
    disease_reason: 'No signs of fungal infection or nutrient deficiency.',
    suggested_solution: 'Continue routine care and seasonal pathogen monitoring.',
  },
  'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot': {
    class_name: 'Corn - Gray Leaf Spot',
    disease_reason: 'Pathogenic fungus Cercospora zeae-maydis. Spreads in prolonged hot, humid weather.',
    suggested_solution: 'Use resistant hybrids. Implement crop rotation and tillage to break the disease cycle.',
  },
  'Corn_(maize)___Common_rust_': {
    class_name: 'Corn - Common Rust',
    disease_reason: 'Puccinia sorghi fungus. Wind-blown spores thrive in cool, moist weather.',
    suggested_solution: 'Plant resistant corn varieties. Apply foliar fungicides if severe infection occurs before silking.',
  },
  'Corn_(maize)___Northern_Leaf_Blight': {
    class_name: 'Corn - Northern Leaf Blight',
    disease_reason: 'Fungus Exserohilum turcicum. Develops during periods of moderate temperatures and heavy dews.',
    suggested_solution: 'Use resistant varieties. Manage crop residue and rotate crops. Fungicide may be necessary in high-yield environments.',
  },
  'Corn_(maize)___healthy': {
    class_name: 'Corn - Healthy',
    disease_reason: 'Plant displays robust green foliage with no spotted lesions or rust pustules.',
    suggested_solution: 'Maintain optimal irrigation and nutrient management.',
  },
  'Grape___Black_rot': {
    class_name: 'Grape - Black Rot',
    disease_reason: 'Fungus Guignardia bidwellii. Overwinters on mummified fruit and cane lesions. Spreads via spring rains.',
    suggested_solution: 'Sanitation is critical—remove mummies. Apply preventative fungicides during early growth stages.',
  },
  'Grape___Esca_(Black_Measles)': {
    class_name: 'Grape - Esca (Black Measles)',
    disease_reason: 'Complex of fungi (Phaeoacremonium spp.). Primarily affects older vines through pruning wounds.',
    suggested_solution: 'Prune out infected cordons/trunks back to healthy wood. Avoid pruning during wet weather.',
  },
  'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)': {
    class_name: 'Grape - Leaf Blight',
    disease_reason: 'Fungal pathogen Pseudocercospora vitis. Affects foliage late in the growing season.',
    suggested_solution: 'Apply protective fungicides. Ensure proper canopy management to facilitate airflow and rapid drying.',
  },
  'Grape___healthy': {
    class_name: 'Grape - Healthy',
    disease_reason: 'Vines show no necrotic lesions, rot, or deformities.',
    suggested_solution: 'Continue standard vineyard management practices and canopy thinning.',
  },
  'Peach___Bacterial_spot': {
    class_name: 'Peach - Bacterial Spot',
    disease_reason: 'Bacterium Xanthomonas campestris pv. pruni. Epidemics occur in warm, wet springs.',
    suggested_solution: 'Plant resistant peach varieties. Apply copper or oxytetracycline sprays in early spring.',
  },
  'Peach___healthy': {
    class_name: 'Peach - Healthy',
    disease_reason: 'Foliage is free from bacterial spot shot-holes or chlorosis.',
    suggested_solution: 'Maintain balanced fertilization to avoid excessively vigorous, susceptible growth.',
  },
  'Pepper,_bell___Bacterial_spot': {
    class_name: 'Bell Pepper - Bacterial Spot',
    disease_reason: 'Xanthomonas species. Spread by splashing rain/irrigation in warm environments.',
    suggested_solution: 'Use certified disease-free seeds/transplants. Apply copper-based bactericides preventatively.',
  },
  'Pepper,_bell___healthy': {
    class_name: 'Bell Pepper - Healthy',
    disease_reason: 'Leaves are solid green without necrotic spotting or yellow halos.',
    suggested_solution: 'Keep foliage dry by utilizing drip irrigation instead of overhead watering.',
  },
  'Potato___Early_blight': {
    class_name: 'Potato - Early Blight',
    disease_reason: 'Fungus Alternaria solani. Frequently impacts stressed or aging plants during alternating wet/dry weather.',
    suggested_solution: 'Maintain adequate plant nutrition and water. Apply preventative fungicides starting at row closure.',
  },
  'Potato___Late_blight': {
    class_name: 'Potato - Late Blight',
    disease_reason: 'Oomycete Phytophthora infestans. Notorious and explosive pathogen active in cool, wet conditions.',
    suggested_solution: 'Destroy cull piles. Use certified seed. Apply robust preventative fungicide programs immediately when weather favors disease.',
  },
  'Potato___healthy': {
    class_name: 'Potato - Healthy',
    disease_reason: 'No signs of early target spots or late blight lesions.',
    suggested_solution: 'Continue preventative scouting and maintaining consistent soil moisture.',
  },
  'Strawberry___Leaf_scorch': {
    class_name: 'Strawberry - Leaf Scorch',
    disease_reason: 'Fungus Diplocarpon earlianum. Spread by splashing water; overwinters on infected leaves.',
    suggested_solution: 'Remove older infected leaves. Ensure wide plant spacing for airflow. Apply appropriate fungicides.',
  },
  'Strawberry___healthy': {
    class_name: 'Strawberry - Healthy',
    disease_reason: 'Vibrant green leaves lacking purple to brown scorching spots.',
    suggested_solution: 'Renovate beds annually to reducing pathogen buildup.',
  },
  'Tomato___Bacterial_spot': {
    class_name: 'Tomato - Bacterial Spot',
    disease_reason: 'Xanthomonas species. Causes localized dark, water-soaked spots on leaves and fruit.',
    suggested_solution: 'Practice strict field sanitation. Avoid overhead irrigation. Copper spray regimens may suppress early outbreaks.',
  },
  'Tomato___Early_blight': {
    class_name: 'Tomato - Early Blight',
    disease_reason: 'Alternaria linariae. Starts on lower, older leaves with characteristic "bullseye" concentric rings.',
    suggested_solution: 'Mulch around bases to prevent soil splash. Remove lower infected leaves. Apply preventative fungicides.',
  },
  'Tomato___Late_blight': {
    class_name: 'Tomato - Late Blight',
    disease_reason: 'Phytophthora infestans. Rapidly destroys complete plants. Thrives in cool, extremely moist environments.',
    suggested_solution: 'Destroy severely infected plants immediately to prevent spread. Maintain strict preventative fungicide applications.',
  },
  'Tomato___Leaf_Mold': {
    class_name: 'Tomato - Leaf Mold',
    disease_reason: 'Fungus Passalora fulva. Common in greenhouse and high-tunnel environments with poor circulation.',
    suggested_solution: 'Increase ventilation and reduce relative humidity below 85%. Prune leaves to increase canopy airflow.',
  },
  'Tomato___Septoria_leaf_spot': {
    class_name: 'Tomato - Septoria Leaf Spot',
    disease_reason: 'Fungus Septoria lycopersici. Overwinters on tomato debris. Heavily impacts lower leaves first.',
    suggested_solution: 'Rotate crops. Stake plants to keep foliage off the ground and mulch heavily. Use regular fungicide sprays.',
  },
  'Tomato___Spider_mites Two-spotted_spider_mite': {
    class_name: 'Tomato - Spider Mites',
    disease_reason: 'Tetranychus urticae. Pests sap plant nutrients causing stippling. They explode in population during hot, dry weather.',
    suggested_solution: 'Introduce predatory mites. Knock down populations with insecticidal soap, neem oil, or horticultural oils.',
  },
  'Tomato___Target_Spot': {
    class_name: 'Tomato - Target Spot',
    disease_reason: 'Fungus Corynespora cassiicola. Thrives in highly humid conditions, causing necrotic lesions.',
    suggested_solution: 'Maximize airflow through pruning and spacing. Apply targeted fungicides early in the disease cycle.',
  },
  'Tomato___Tomato_Yellow_Leaf_Curl_Virus': {
    class_name: 'Tomato - Yellow Leaf Curl Virus',
    disease_reason: 'Begomovirus transmitted exclusively by the Silverleaf Whitefly. Causes severe stunting and leaf curling.',
    suggested_solution: 'Manage whitefly populations aggressively. Remove symptomatic plants immediately. Use resistant varieties.',
  },
  'Tomato___Tomato_mosaic_virus': {
    class_name: 'Tomato - Mosaic Virus',
    disease_reason: 'Tobamovirus spread mechanically by hands, tools, and occasionally seed.',
    suggested_solution: 'Wash hands and disinfect tools frequently. Do not use tobacco products near plants. Destroy infected specimens.',
  },
  'Tomato___healthy': {
    class_name: 'Tomato - Healthy',
    disease_reason: 'Plant tissue is pristine with active healthy growth.',
    suggested_solution: 'Continue balanced nutrition, proactive pathogen scouting, and soil moisture maintenance.',
  }
};

export function getDiseaseInfo(apiClassLabel: string): DiseaseInfo {
  if (diseaseMapping[apiClassLabel]) {
    return diseaseMapping[apiClassLabel];
  }
  
  // Fallback for unknown classes
  return {
    class_name: apiClassLabel.replace(/___/g, ' - ').replace(/_/g, ' '),
    disease_reason: 'Pathogen reasoning data not available for this specific anomaly classification.',
    suggested_solution: 'Monitor the crop closely. If conditions deteriorate, consult a local agricultural extension expert.',
  };
}
