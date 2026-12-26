// Nguồn từng ảnh: [tác giả, giấy phép, trang gốc]
const CREDITS = {
 "copd2": ["Gupta P và cs. World J Cardiol 2021;13:533, Hình 6 (phỏng theo Burns, LITFL)", "CC BY-NC 4.0", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8554360/"],
 "c46": ["LITFL, ECG Case 140 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-140/"],
 "c46b": ["LITFL, ECG Case 140 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-140/"],
 "c45": ["LITFL, ECG Case 141 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-141/"],
 "c45b": ["LITFL, ECG Case 141 (David Yu), ECG tạo bằng Squiggler", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-141/"],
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
 ],
 "t001": ["LITFL, ECG Case 001", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-001/"],
 "t001b": ["LITFL, ECG Case 001", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-001/"],
 "t002": ["LITFL, ECG Case 002", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-002/"],
 "t002b": ["LITFL, ECG Case 002", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-002/"],
 "t003": ["LITFL, ECG Case 003", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-003/"],
 "t003b": ["LITFL, ECG Case 003", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-003/"],
 "t004": ["LITFL, ECG Case 004", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-004/"],
 "t005a": ["LITFL, ECG Case 005", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-005/"],
 "t005b": ["LITFL, ECG Case 005", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-005/"],
 "t005c": ["LITFL, ECG Case 005", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-005/"],
 "t005d": ["LITFL, ECG Case 005", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-005/"],
 "t006": ["LITFL, ECG Case 006", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-006/"],
 "t006b": ["LITFL, ECG Case 006", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-006/"],
 "t007": ["LITFL, ECG Case 007", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-007/"],
 "t008": ["LITFL, ECG Case 008", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-008/"],
 "t008b": ["LITFL, ECG Case 008", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-008/"],
 "t009": ["LITFL, ECG Case 009", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-009/"],
 "t009b": ["LITFL, ECG Case 009", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-009/"],
 "t010": ["LITFL, ECG Case 010", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-010/"],
 "t010b": ["LITFL, ECG Case 010", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-010/"],
 "t011": ["LITFL, ECG Case 011", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-011/"],
 "t012": ["LITFL, ECG Case 012", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-012/"],
 "t013": ["LITFL, ECG Case 013", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-013/"],
 "t013b": ["LITFL, ECG Case 013", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-013/"],
 "t014": ["LITFL, ECG Case 014", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-014/"],
 "t014b": ["LITFL, ECG Case 014", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-014/"],
 "t015": ["LITFL, ECG Case 015", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-015/"],
 "t015b": ["LITFL, ECG Case 015", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-015/"],
 "t016": ["LITFL, ECG Case 016", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-016/"],
 "t016b": ["LITFL, ECG Case 016", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-016/"],
 "t017": ["LITFL, ECG Case 017", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-017/"],
 "t017b": ["LITFL, ECG Case 017", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-017/"],
 "t018": ["LITFL, ECG Case 018", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-018/"],
 "t018b": ["LITFL, ECG Case 018", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-018/"],
 "t019": ["LITFL, ECG Case 019", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-019/"],
 "t019b": ["LITFL, ECG Case 019", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-019/"],
 "t020": ["LITFL, ECG Case 020", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-020/"],
 "t021": ["LITFL, ECG Case 021", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-021/"],
 "t021b": ["LITFL, ECG Case 021", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-021/"],
 "t022": ["LITFL, ECG Case 022", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-022/"],
 "t022b": ["LITFL, ECG Case 022", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-022/"],
 "t023": ["LITFL, ECG Case 023", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-023/"],
 "t023b": ["LITFL, ECG Case 023", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-023/"],
 "t024": ["LITFL, ECG Case 024", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-024/"],
 "t025": ["LITFL, ECG Case 025", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-025/"],
 "t026": ["LITFL, ECG Case 026", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-026/"],
 "t026b": ["LITFL, ECG Case 026", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-026/"],
 "t027": ["LITFL, ECG Case 027", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-027/"],
 "t027b": ["LITFL, ECG Case 027", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-027/"],
 "t028": ["LITFL, ECG Case 028", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-028/"],
 "t028b": ["LITFL, ECG Case 028", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-028/"],
 "t029": ["LITFL, ECG Case 029", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-029/"],
 "t030": ["LITFL, ECG Case 030", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-030/"],
 "t030b": ["LITFL, ECG Case 030", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-030/"],
 "t031": ["LITFL, ECG Case 031", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-031/"],
 "t031b": ["LITFL, ECG Case 031", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-031/"],
 "t032": ["LITFL, ECG Case 032", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-032/"],
 "t032b": ["LITFL, ECG Case 032", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-032/"],
 "t032c": ["LITFL, ECG Case 032", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-032/"],
 "t033": ["LITFL, ECG Case 033", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-033/"],
 "t034": ["LITFL, ECG Case 034", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-034/"],
 "t034b": ["LITFL, ECG Case 034", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-034/"],
 "t034c": ["LITFL, ECG Case 034", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-034/"],
 "t035": ["LITFL, ECG Case 035", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-035/"],
 "t036": ["LITFL, ECG Case 036", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-036/"],
 "t037": ["LITFL, ECG Case 037", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-037/"],
 "t038": ["LITFL, ECG Case 038", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-038/"],
 "t039": ["LITFL, ECG Case 039", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-039/"],
 "t040": ["LITFL, ECG Case 040", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-040/"],
 "t040b": ["LITFL, ECG Case 040", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-040/"],
 "t041": ["LITFL, ECG Case 041", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-041/"],
 "t042": ["LITFL, ECG Case 042", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-042/"],
 "t042b": ["LITFL, ECG Case 042", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-042/"],
 "t042c": ["LITFL, ECG Case 042", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-042/"],
 "t043": ["LITFL, ECG Case 043", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-043/"],
 "t043b": ["LITFL, ECG Case 043", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-043/"],
 "t043c": ["LITFL, ECG Case 043", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-043/"],
 "t044": ["LITFL, ECG Case 044", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-044/"],
 "t045": ["LITFL, ECG Case 045", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-045/"],
 "t046": ["LITFL, ECG Case 046", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-046/"],
 "t046b": ["LITFL, ECG Case 046", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-046/"],
 "t046c": ["LITFL, ECG Case 046", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-046/"],
 "t046e": ["LITFL, ECG Case 046", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-046/"],
 "t046i": ["LITFL, ECG Case 046", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-046/"],
 "t047": ["LITFL, ECG Case 047", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-047/"],
 "t047c": ["LITFL, ECG Case 047", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-047/"],
 "t047d": ["LITFL, ECG Case 047", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-047/"],
 "t047e": ["LITFL, ECG Case 047", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-047/"],
 "t048": ["LITFL, ECG Case 048", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-048/"],
 "t049": ["LITFL, ECG Case 049", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-049/"],
 "t049b": ["LITFL, ECG Case 049", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-049/"],
 "t049c": ["LITFL, ECG Case 049", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-049/"],
 "t050": ["LITFL, ECG Case 050", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-050/"],
 "t051": ["LITFL, ECG Case 051", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-051/"],
 "t052": ["LITFL, ECG Case 052", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-052/"],
 "t052b": ["LITFL, ECG Case 052", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-052/"],
 "t052c": ["LITFL, ECG Case 052", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-052/"],
 "t052d": ["LITFL, ECG Case 052", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-052/"],
 "t053": ["LITFL, ECG Case 053", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-053/"],
 "t053b": ["LITFL, ECG Case 053", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-053/"],
 "t054": ["LITFL, ECG Case 054", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-054/"],
 "t055": ["LITFL, ECG Case 055", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-055/"],
 "t055b": ["LITFL, ECG Case 055", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-055/"],
 "t055c": ["LITFL, ECG Case 055", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-055/"],
 "t055d": ["LITFL, ECG Case 055", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-055/"],
 "t056": ["LITFL, ECG Case 056", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-056/"],
 "t056b": ["LITFL, ECG Case 056", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-056/"],
 "t057": ["LITFL, ECG Case 057", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-057/"],
 "t058": ["LITFL, ECG Case 058", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-058/"],
 "t059": ["LITFL, ECG Case 059", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-059/"],
 "t060": ["LITFL, ECG Case 060", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-060/"],
 "t061": ["LITFL, ECG Case 061", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-061/"],
 "t062": ["LITFL, ECG Case 062", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-062/"],
 "t062b": ["LITFL, ECG Case 062", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-062/"],
 "t063": ["LITFL, ECG Case 063", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-063/"],
 "t064": ["LITFL, ECG Case 064", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-064/"],
 "t065": ["LITFL, ECG Case 065", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-065/"],
 "t065b": ["LITFL, ECG Case 065", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-065/"],
 "t066": ["LITFL, ECG Case 066", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-066/"],
 "t066b": ["LITFL, ECG Case 066", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-066/"],
 "t067": ["LITFL, ECG Case 067", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-067/"],
 "t068": ["LITFL, ECG Case 068", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-068/"],
 "t069": ["LITFL, ECG Case 069", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-069/"],
 "t070": ["LITFL, ECG Case 070", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-070/"],
 "t071": ["LITFL, ECG Case 071", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-071/"],
 "t072": ["LITFL, ECG Case 072", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-072/"],
 "t073": ["LITFL, ECG Case 073", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-073/"],
 "t074": ["LITFL, ECG Case 074", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-074/"],
 "t075": ["LITFL, ECG Case 075", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-075/"],
 "t075b": ["LITFL, ECG Case 075", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-075/"],
 "t076": ["LITFL, ECG Case 076", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-076/"],
 "t077": ["LITFL, ECG Case 077", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-077/"],
 "t078": ["LITFL, ECG Case 078", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-078/"],
 "t078b": ["LITFL, ECG Case 078", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-078/"],
 "t079": ["LITFL, ECG Case 079", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-079/"],
 "t080": ["LITFL, ECG Case 080", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-080/"],
 "t081": ["LITFL, ECG Case 081", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-081/"],
 "t081b": ["LITFL, ECG Case 081", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-081/"],
 "t081c": ["LITFL, ECG Case 081", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-081/"],
 "t082": ["LITFL, ECG Case 082", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-082/"],
 "t082b": ["LITFL, ECG Case 082", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-082/"],
 "t083": ["LITFL, ECG Case 083", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-083/"],
 "t084": ["LITFL, ECG Case 084", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-084/"],
 "t084b": ["LITFL, ECG Case 084", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-084/"],
 "t085": ["LITFL, ECG Case 085", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-085/"],
 "t085b": ["LITFL, ECG Case 085", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-085/"],
 "t086": ["LITFL, ECG Case 086", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-086/"],
 "t087": ["LITFL, ECG Case 087", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-087/"],
 "t088": ["LITFL, ECG Case 088", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-088/"],
 "t089": ["LITFL, ECG Case 089", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-089/"],
 "t089b": ["LITFL, ECG Case 089", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-089/"],
 "t090": ["LITFL, ECG Case 090", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-090/"],
 "t090b": ["LITFL, ECG Case 090", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-090/"],
 "t091": ["LITFL, ECG Case 091", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-091/"],
 "t092": ["LITFL, ECG Case 092", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-092/"],
 "t092b": ["LITFL, ECG Case 092", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-092/"],
 "t093": ["LITFL, ECG Case 093", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-093/"],
 "t093b": ["LITFL, ECG Case 093", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-093/"],
 "t094": ["LITFL, ECG Case 094", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-094/"],
 "t095": ["LITFL, ECG Case 095", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-095/"],
 "t096": ["LITFL, ECG Case 096", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-096/"],
 "t096b": ["LITFL, ECG Case 096", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-096/"],
 "t097": ["LITFL, ECG Case 097", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-097/"],
 "t097b": ["LITFL, ECG Case 097", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-097/"],
 "t098": ["LITFL, ECG Case 098", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-098/"],
 "t099": ["LITFL, ECG Case 099", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-099/"],
 "t099b": ["LITFL, ECG Case 099", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-099/"],
 "t100": ["LITFL, ECG Case 100", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-100/"],
 "t100b": ["LITFL, ECG Case 100", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-100/"],
 "t101": ["LITFL, ECG Case 101", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-101/"],
 "t101b": ["LITFL, ECG Case 101", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-101/"],
 "t102": ["LITFL, ECG Case 102", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-102/"],
 "t103": ["LITFL, ECG Case 103", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-103/"],
 "t103b": ["LITFL, ECG Case 103", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-103/"],
 "t104": ["LITFL, ECG Case 104", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-104/"],
 "t104b": ["LITFL, ECG Case 104", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-104/"],
 "t105": ["LITFL, ECG Case 105", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-105/"],
 "t106": ["LITFL, ECG Case 106", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-106/"],
 "t107": ["LITFL, ECG Case 107", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-107/"],
 "t108": ["LITFL, ECG Case 108", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-108/"],
 "t108b": ["LITFL, ECG Case 108", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-108/"],
 "t109": ["LITFL, ECG Case 109", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-109/"],
 "t109b": ["LITFL, ECG Case 109", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-109/"],
 "t110": ["LITFL, ECG Case 110", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-110/"],
 "t111": ["LITFL, ECG Case 111", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-111/"],
 "t111b": ["LITFL, ECG Case 111", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-111/"],
 "t112": ["LITFL, ECG Case 112", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-112/"],
 "t112b": ["LITFL, ECG Case 112", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-112/"],
 "t113": ["LITFL, ECG Case 113", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-113/"],
 "t114": ["LITFL, ECG Case 114", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-114/"],
 "t114b": ["LITFL, ECG Case 114", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-114/"],
 "t115": ["LITFL, ECG Case 115", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-115/"],
 "t116": ["LITFL, ECG Case 116", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-116/"],
 "t116b": ["LITFL, ECG Case 116", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-116/"],
 "t117": ["LITFL, ECG Case 117", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-117/"],
 "t117b": ["LITFL, ECG Case 117", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-117/"],
 "t118": ["LITFL, ECG Case 118", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-118/"],
 "t118b": ["LITFL, ECG Case 118", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-118/"],
 "t119": ["LITFL, ECG Case 119", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-119/"],
 "t120": ["LITFL, ECG Case 120", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-120/"],
 "t121": ["LITFL, ECG Case 121", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-121/"],
 "t121b": ["LITFL, ECG Case 121", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-121/"],
 "t122": ["LITFL, ECG Case 122", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-122/"],
 "t122b": ["LITFL, ECG Case 122", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-122/"],
 "t123": ["LITFL, ECG Case 123", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-123/"],
 "t123b": ["LITFL, ECG Case 123", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-123/"],
 "t124": ["LITFL, ECG Case 124", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-124/"],
 "t125": ["LITFL, ECG Case 125", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-125/"],
 "t125b": ["LITFL, ECG Case 125", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-125/"],
 "t125c": ["LITFL, ECG Case 125", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-125/"],
 "t125d": ["LITFL, ECG Case 125", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-125/"],
 "t126": ["LITFL, ECG Case 126", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-126/"],
 "t126b": ["LITFL, ECG Case 126", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-126/"],
 "t126c": ["LITFL, ECG Case 126", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-126/"],
 "t127": ["LITFL, ECG Case 127", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-127/"],
 "t127b": ["LITFL, ECG Case 127", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-127/"],
 "t128": ["LITFL, ECG Case 128", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-128/"],
 "t128b": ["LITFL, ECG Case 128", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-128/"],
 "t128c": ["LITFL, ECG Case 128", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-128/"],
 "t129": ["LITFL, ECG Case 129", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-129/"],
 "t129b": ["LITFL, ECG Case 129", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-129/"],
 "t130": ["LITFL, ECG Case 130", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-130/"],
 "t130b": ["LITFL, ECG Case 130", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-130/"],
 "t130c": ["LITFL, ECG Case 130", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-130/"],
 "t131": ["LITFL, ECG Case 131", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-131/"],
 "t131b": ["LITFL, ECG Case 131", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-131/"],
 "t131c": ["LITFL, ECG Case 131", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-131/"],
 "t131d": ["LITFL, ECG Case 131", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-131/"],
 "t132": ["LITFL, ECG Case 132", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-132/"],
 "t132b": ["LITFL, ECG Case 132", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-132/"],
 "t133": ["LITFL, ECG Case 133", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-133/"],
 "t133b": ["LITFL, ECG Case 133", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-133/"],
 "t134": ["LITFL, ECG Case 134", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-134/"],
 "t134b": ["LITFL, ECG Case 134", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-134/"],
 "t134e": ["LITFL, ECG Case 134", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-134/"],
 "t135": ["LITFL, ECG Case 135", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-135/"],
 "t135b": ["LITFL, ECG Case 135", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-135/"],
 "t135e": ["LITFL, ECG Case 135", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-135/"],
 "t135f": ["LITFL, ECG Case 135", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-135/"],
 "t136": ["LITFL, ECG Case 136", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-136/"],
 "t136b": ["LITFL, ECG Case 136", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-136/"],
 "t137": ["LITFL, ECG Case 137", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-137/"],
 "t137b": ["LITFL, ECG Case 137", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-137/"],
 "t137c": ["LITFL, ECG Case 137", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-137/"],
 "t138": ["LITFL, ECG Case 138", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-138/"],
 "t138b": ["LITFL, ECG Case 138", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-138/"],
 "t139": ["LITFL, ECG Case 139", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-139/"],
 "t139b": ["LITFL, ECG Case 139", "CC BY-NC-SA 4.0", "https://litfl.com/ecg-case-139/"],
tpac1:["LITFL, Premature Atrial Complex (Ed Burns, Robert Buttner)","CC BY-NC-SA 4.0","https://litfl.com/premature-atrial-complex-pac/"],
tpac2:["LITFL, Premature Atrial Complex (Ed Burns, Robert Buttner)","CC BY-NC-SA 4.0","https://litfl.com/premature-atrial-complex-pac/"]
};
