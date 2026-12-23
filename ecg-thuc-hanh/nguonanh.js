// Nguồn từng ảnh: [tác giả, giấy phép, trang gốc]
const CREDITS = {
 "c46": ["LITFL, ECG Case 140 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-140/"],
 "c46b": ["LITFL, ECG Case 140 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-140/"],
 "c45": ["LITFL, ECG Case 141 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-141/"],
 "c45b": ["LITFL, ECG Case 141 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-141/"],
 "c34": ["LITFL, ECG Case 133 (Robert Buttner, Emre Aslanger)", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-133/"],
 "c34b": ["LITFL, ECG Case 133 (Robert Buttner, Emre Aslanger)", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-133/"],
 "c01": [
  "LITFL ECG Library",
  "CC BY-NC-SA 4.0",
  "https://litfl.com/av-block-2nd-degree-mobitz-i-wenckebach-phenomenon/"
 ],
 "c03": [
  "LITFL ECG Library",
  "CC BY-NC-SA 4.0",
  "https://litfl.com/av-block-3rd-degree-complete-heart-block/"
 ],
 "c04": [
  "LITFL ECG Library",
  "CC BY-NC-SA 4.0",
  "https://litfl.com/atrial-fibrillation-ecg-library/"
 ],
 "k01": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:2ndDegreeType2.jpg"
 ],
 "k02": [
  "Dr. Alberto Giniger, ICBA, Buenos Aires, Argentina",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:ICBA00014_(CardioNetworks_ECGpedia).jpg"
 ],
 "k03": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:CompleteHeartBlock.jpg"
 ],
 "k04": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:2to1block.jpg"
 ],
 "k05": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Aflut.jpg"
 ],
 "k06": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:RapidAFib150.jpg"
 ],
 "k07": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:SVT2012.JPG"
 ],
 "k11": [
  "Dr. Alberto Giniger, ICBA, Buenos Aires, Argentina",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:ICBA00021_(CardioNetworks_ECGpedia).jpg"
 ],
 "k12": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:WPW2015.jpg"
 ],
 "k13": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Inferior_and_RtV_MI_12_lead.jpg"
 ],
 "k14": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Inferior_and_RtV_MI_with_PVC_15_lead.jpg"
 ],
 "k15": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E310_(CardioNetworks_ECGpedia).jpg"
 ],
 "k16": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Wellens2.JPG"
 ],
 "k17": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:AnteriorLateralMI.jpg"
 ],
 "k18": [
  "Displaced",
  "Public domain",
  "https://commons.wikimedia.org/wiki/File:12_Lead_EKG_ST_Elevation_tracing_only.jpg"
 ],
 "k19": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:LeftvAneurysmCrop.jpg"
 ],
 "k20": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:BER2012.JPG"
 ],
 "k21": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Pericarditis2016.jpg"
 ],
 "k22": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Electrical_Alternans.JPG"
 ],
 "k23": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:HyperK7.6.jpg"
 ],
 "k24": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:LowKECG.JPG"
 ],
 "k25": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Left_ventricular_hypertrophy_with_secondary_repolarization.jpg"
 ],
 "k26a": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E218_(CardioNetworks_ECGpedia).jpg"
 ],
 "k26b": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E218_(CardioNetworks_ECGpedia).jpg"
 ],
 "k27": [
  "Steven Fruitsmaak",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Bifascicular_block_ECG.png"
 ],
 "k28": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Cardiogram_indicating_right_bundle_branch_block.jpg"
 ],
 "k29": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E217_(CardioNetworks_ECGpedia).jpg"
 ],
 "k30": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E315_(CardioNetworks_ECGpedia).jpg"
 ],
 "k32": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:RAE2015.JPG"
 ],
 "k33": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E0007081_(CardioNetworks_ECGpedia).jpg"
 ],
 "k34": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E0007082_(CardioNetworks_ECGpedia).jpg"
 ],
 "k36": [
  "P.G. Postema, MD, AMC / CardioNetworks ECGpedia",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Brugada_syndrome_type1_example4_(CardioNetworks_ECGpedia).png"
 ],
 "k37": [
  "Steven Fruitsmaak",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Brady-tachy_syndrome_atrial_fibrillation.png"
 ],
 "k38": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Sinustachy.JPG"
 ],
 "k39": [
  "Tác giả ẩn danh trên Wikimedia Commons",
  "Public domain",
  "https://commons.wikimedia.org/wiki/File:ECG_005_a.jpg"
 ],
 "k40": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Duelchamber.JPG"
 ],
 "k41": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:AtrialPacemakerECG.JPG"
 ],
 "k42": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E351_(CardioNetworks_ECGpedia).jpg"
 ],
 "k43": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E242_(CardioNetworks_ECGpedia).jpg"
 ],
 "k44": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E253_(CardioNetworks_ECGpedia).jpg"
 ],
 "k47": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:PericarditisECG.JPG"
 ],
 "k48": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:HypoK2.4.jpg"
 ],
 "k49": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:IandRStemi.JPG"
 ],
 "k50": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:112_(CardioNetworks_ECGpedia).jpg"
 ],
 "k51": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:WPW2012.jpg"
 ],
 "k52": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:FirstAVBlock.jpg"
 ],
 "k53": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Bigeminy2010.JPG"
 ],
 "k54": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:DeltaWave09.JPG"
 ],
 "k55": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E000592_(CardioNetworks_ECGpedia).jpg"
 ],
 "k56": [
  "James Heilman, MD",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Sinusarythmia.jpg"
 ],
 "k59": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:HyperK2014.JPG"
 ],
 "k61": [
  "Michael Rosengarten BEng, MD, McGill",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:E236_(CardioNetworks_ECGpedia).jpg"
 ],
 "k62": [
  "James Heilman, MD",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Ectopic_atrial_rythmn2015.jpg"
 ]
};
