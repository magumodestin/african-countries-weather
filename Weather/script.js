const DATA = {
  ZA: [
    ["Johannesburg", -26.2, 28.04],
    ["Cape Town", -33.92, 18.42],
    ["Durban", -29.85, 31.02],
    ["Pretoria", -25.74, 28.18],
    ["Gqeberha", -33.96, 25.6],
    ["Bloemfontein", -29.08, 26.21],
    ["East London", -33.02, 27.91],
    ["Polokwane", -23.9, 29.45],
    ["Mbombela", -25.47, 30.97],
    ["Kimberley", -28.74, 24.77],
    ["Pietermaritzburg", -29.62, 30.39],
    ["Rustenburg", -25.67, 27.24],
    ["Mahikeng", -25.86, 25.64],
    ["Upington", -28.45, 21.26],
    ["Stellenbosch", -33.93, 18.86],
    ["George", -33.96, 22.46],
    ["Knysna", -34.04, 23.05],
    ["Richards Bay", -28.78, 32.04],
    ["Ladysmith", -28.56, 29.78],
    ["Newcastle", -27.76, 29.93],
    ["Welkom", -27.98, 26.73],
    ["Kroonstad", -27.65, 27.23],
    ["Potchefstroom", -26.72, 27.1],
    ["Klerksdorp", -26.85, 26.67],
    ["Vereeniging", -26.67, 27.93],
    ["Secunda", -26.55, 29.17],
    ["eMalahleni", -25.87, 29.23],
    ["Makhado", -23.05, 29.9],
    ["Musina", -22.35, 30.04],
    ["Thohoyandou", -22.95, 30.48],
    ["Mthatha", -31.59, 28.78],
    ["Komani", -31.9, 26.88],
    ["Makhanda", -33.31, 26.52],
    ["Oudtshoorn", -33.59, 22.2],
    ["Worcester", -33.65, 19.45],
    ["Paarl", -33.73, 18.97],
    ["Saldanha", -33.01, 17.94],
    ["Springbok", -29.66, 17.89],
    ["Kuruman", -27.46, 23.43],
    ["Vryburg", -26.96, 24.73],
    ["Bethlehem", -28.23, 28.31],
    ["Harrismith", -28.27, 29.13],
    ["Ermelo", -26.53, 29.98],
    ["Piet Retief", -27.0, 30.81],
  ],
  ZW: [
    ["Harare", -17.82, 31.05],
    ["Bulawayo", -20.15, 28.58],
    ["Mutare", -18.97, 32.67],
    ["Gweru", -19.45, 29.81],
    ["Masvingo", -20.07, 30.83],
    ["Chitungwiza", -18.01, 31.04],
    ["Kwekwe", -18.93, 29.81],
    ["Kadoma", -18.33, 29.91],
    ["Kariba", -16.52, 28.8],
    ["Victoria Falls", -17.93, 25.83],
    ["Hwange", -18.37, 26.5],
    ["Chinhoyi", -17.36, 30.2],
    ["Marondera", -18.19, 31.55],
    ["Beitbridge", -22.22, 30.0],
    ["Chimanimani", -19.8, 32.87],
    ["Chipinge", -20.19, 32.62],
    ["Rusape", -18.53, 32.13],
    ["Nyanga", -18.22, 32.75],
    ["Headlands", -18.32, 32.07],
    ["Checheche", -20.48, 32.3],
    ["Triangle", -21.03, 31.45],
    ["Chiredzi", -21.05, 31.67],
    ["Zvishavane", -20.33, 30.07],
    ["Shurugwi", -19.67, 30.01],
    ["Mvuma", -19.28, 30.53],
    ["Chivhu", -19.02, 30.89],
    ["Gokwe", -18.22, 28.93],
    ["Redcliff", -19.03, 29.78],
    ["Karoi", -16.81, 29.69],
    ["Banket", -17.38, 30.4],
    ["Chegutu", -18.13, 30.14],
    ["Norton", -17.88, 30.7],
    ["Ruwa", -17.89, 31.24],
    ["Epworth", -17.89, 31.15],
    ["Murehwa", -17.65, 31.78],
    ["Mutoko", -17.4, 32.22],
    ["Mount Darwin", -16.77, 31.58],
    ["Bindura", -17.3, 31.33],
    ["Centenary", -16.73, 31.1],
    ["Guruve", -16.66, 30.7],
    ["Mazowe", -17.52, 30.97],
    ["Shamva", -17.31, 31.57],
    ["Mvurwi", -17.03, 30.85],
    ["Mhangura", -16.9, 30.18],
    ["Chirundu", -16.03, 28.85],
    ["Muzarabani", -16.35, 31.07],
    ["Binga", -17.62, 27.34],
    ["Lupane", -18.93, 27.8],
    ["Nkayi", -19.0, 28.9],
    ["Tsholotsho", -19.77, 27.76],
    ["Dete", -18.62, 26.85],
    ["Plumtree", -20.48, 27.82],
    ["Gwanda", -20.94, 29.0],
    ["Esigodini", -20.28, 28.94],
    ["Filabusi", -20.54, 29.28],
    ["Mberengwa", -20.48, 29.92],
    ["Mashava", -20.05, 30.47],
    ["Bikita", -20.08, 31.65],
    ["Zaka", -20.32, 31.47],
    ["Birchenough Bridge", -19.97, 32.35],
    ["Mount Selinda", -20.43, 32.7],
    ["Honde Valley", -18.6, 32.85],
    ["Juliasdale", -18.45, 32.65],
    ["Penhalonga", -18.9, 32.68],
    ["Odzi", -18.95, 32.38],
    ["Macheke", -18.15, 31.85],
    ["Wedza", -18.63, 31.57],
  ],
  BW: [
    ["Gaborone", -24.62, 25.91],
    ["Francistown", -21.17, 27.51],
    ["Maun", -19.98, 23.42],
    ["Kasane", -17.79, 25.15],
    ["Serowe", -22.39, 26.71],
    ["Molepolole", -24.41, 25.49],
    ["Selebi-Phikwe", -21.98, 27.84],
    ["Palapye", -22.55, 27.13],
    ["Ghanzi", -21.7, 21.65],
    ["Jwaneng", -24.6, 24.73],
    ["Mahalapye", -23.1, 26.82],
    ["Lobatse", -25.22, 25.68],
    ["Kanye", -24.97, 25.34],
    ["Mochudi", -24.38, 26.15],
    ["Tsabong", -26.02, 22.4],
    ["Orapa", -21.31, 25.37],
    ["Letlhakane", -21.42, 25.58],
    ["Tonota", -21.45, 27.46],
    ["Shakawe", -18.37, 21.84],
    ["Nata", -20.21, 26.19],
    ["Thamaga", -24.67, 25.54],
    ["Ramotswa", -24.87, 25.87],
    ["Bobonong", -21.97, 28.43],
    ["Mmadinare", -21.88, 27.75],
    ["Hukuntsi", -24.0, 21.77],
  ],
  NA: [
    ["Windhoek", -22.56, 17.06],
    ["Walvis Bay", -22.95, 14.5],
    ["Swakopmund", -22.67, 14.53],
    ["Rundu", -17.93, 19.77],
    ["Oshakati", -17.79, 15.7],
    ["Katima Mulilo", -17.5, 24.27],
    ["Keetmanshoop", -26.58, 18.13],
    ["Luderitz", -26.65, 15.16],
    ["Otjiwarongo", -20.46, 16.65],
    ["Tsumeb", -19.23, 17.71],
    ["Gobabis", -22.45, 18.97],
    ["Mariental", -24.63, 17.97],
    ["Grootfontein", -19.57, 18.12],
    ["Outjo", -20.11, 16.15],
    ["Opuwo", -18.06, 13.84],
    ["Henties Bay", -22.12, 14.28],
    ["Karibib", -21.94, 15.85],
    ["Omaruru", -21.43, 15.94],
    ["Okahandja", -21.98, 16.92],
    ["Rehoboth", -23.32, 17.08],
    ["Ondangwa", -17.91, 15.97],
    ["Eenhana", -17.47, 16.33],
    ["Nkurenkuru", -17.63, 18.6],
    ["Aranos", -24.13, 19.12],
    ["Usakos", -22.0, 15.6],
    ["Oranjemund", -28.55, 16.43],
    ["Noordoewer", -28.75, 17.61],
    ["Ruacana", -17.4, 14.2],
    ["Divundu", -18.1, 21.4],
    ["Khorixas", -20.37, 14.97],
  ],
  ZM: [
    ["Lusaka", -15.38, 28.32],
    ["Ndola", -12.96, 28.63],
    ["Kitwe", -12.8, 28.21],
    ["Livingstone", -17.85, 25.85],
    ["Kabwe", -14.45, 28.45],
    ["Chipata", -13.64, 32.65],
    ["Kasama", -10.21, 31.18],
    ["Solwezi", -12.18, 26.4],
    ["Mongu", -15.25, 23.13],
    ["Choma", -16.81, 26.99],
    ["Mansa", -11.2, 28.89],
    ["Mpika", -11.83, 31.46],
    ["Kapiri Mposhi", -13.97, 28.67],
    ["Mazabuka", -15.86, 27.75],
    ["Monze", -16.28, 27.48],
    ["Kafue", -15.77, 28.18],
    ["Chingola", -12.53, 27.85],
    ["Mufulira", -12.55, 28.24],
    ["Luanshya", -13.14, 28.4],
    ["Chililabombwe", -12.37, 27.82],
    ["Mwinilunga", -11.74, 24.43],
    ["Zambezi", -13.54, 23.11],
    ["Senanga", -16.12, 23.27],
    ["Sesheke", -17.47, 24.3],
    ["Siavonga", -16.54, 28.71],
    ["Petauke", -14.25, 31.33],
    ["Lundazi", -12.29, 33.17],
    ["Nakonde", -9.33, 32.76],
    ["Mbala", -8.84, 31.37],
    ["Samfya", -11.36, 29.55],
    ["Kaoma", -14.8, 24.8],
    ["Mumbwa", -14.98, 27.06],
  ],
  MZ: [
    ["Maputo", -25.96, 32.57],
    ["Beira", -19.84, 34.85],
    ["Nampula", -15.11, 39.26],
    ["Tete", -16.15, 33.59],
    ["Quelimane", -17.88, 36.89],
    ["Pemba", -12.97, 40.52],
    ["Xai-Xai", -25.05, 33.64],
    ["Inhambane", -23.87, 35.38],
    ["Lichinga", -13.31, 35.24],
    ["Chimoio", -19.12, 33.48],
    ["Mocuba", -16.84, 36.99],
    ["Gurue", -15.47, 36.98],
    ["Angoche", -16.23, 39.91],
    ["Ilha de Mocambique", -15.03, 40.74],
    ["Cuamba", -14.8, 36.54],
    ["Montepuez", -13.13, 39.0],
    ["Chokwe", -24.53, 32.99],
    ["Macia", -25.03, 33.1],
    ["Manhica", -25.4, 32.8],
    ["Matola", -25.96, 32.46],
    ["Vilankulo", -22.0, 35.31],
    ["Maxixe", -23.86, 35.35],
    ["Songo", -15.6, 32.75],
    ["Moatize", -16.11, 33.74],
    ["Gorongosa", -18.68, 34.08],
    ["Dondo", -19.61, 34.74],
    ["Marromeu", -18.28, 35.95],
    ["Mocimboa da Praia", -11.35, 40.35],
    ["Ponta do Ouro", -26.84, 32.89],
    ["Manica", -18.94, 32.87],
    ["Espungabera", -20.46, 32.79],
  ],
  LS: [
    ["Maseru", -29.31, 27.48],
    ["Teyateyaneng", -28.95, 27.75],
    ["Mafeteng", -29.81, 27.24],
    ["Hlotse", -28.87, 28.05],
    ["Mohale's Hoek", -30.15, 27.48],
    ["Quthing", -30.4, 27.7],
    ["Butha-Buthe", -28.77, 28.25],
    ["Mokhotlong", -29.29, 29.07],
    ["Roma", -29.45, 27.72],
    ["Thaba-Tseka", -29.52, 28.61],
    ["Qacha's Nek", -30.12, 28.69],
    ["Peka", -28.99, 27.84],
    ["Maputsoe", -28.88, 27.9],
    ["Semonkong", -29.84, 28.05],
    ["Morija", -29.62, 27.5],
  ],
  SZ: [
    ["Mbabane", -26.3, 31.13],
    ["Manzini", -26.49, 31.37],
    ["Big Bend", -26.81, 31.93],
    ["Nhlangano", -27.11, 31.2],
    ["Siteki", -26.46, 31.95],
    ["Piggs Peak", -25.96, 31.25],
    ["Lobamba", -26.47, 31.2],
    ["Matsapha", -26.52, 31.3],
    ["Hlatikulu", -26.95, 31.31],
    ["Mhlume", -26.03, 31.85],
    ["Simunye", -26.22, 31.93],
    ["Tshaneni", -25.97, 31.73],
    ["Lavumisa", -27.31, 31.89],
    ["Mankayane", -26.67, 31.05],
    ["Ezulwini", -26.43, 31.18],
  ],
  MW: [
    ["Lilongwe", -13.96, 33.77],
    ["Blantyre", -15.78, 35.0],
    ["Mzuzu", -11.46, 34.02],
    ["Zomba", -15.38, 35.33],
    ["Kasungu", -13.03, 33.48],
    ["Mangochi", -14.48, 35.26],
    ["Karonga", -9.93, 33.93],
    ["Salima", -13.78, 34.46],
    ["Nkhotakota", -12.92, 34.3],
    ["Dedza", -14.38, 34.33],
    ["Ntcheu", -14.82, 34.64],
    ["Balaka", -14.98, 34.96],
    ["Liwonde", -15.07, 35.22],
    ["Mulanje", -16.03, 35.5],
    ["Chikwawa", -16.03, 34.8],
    ["Nsanje", -16.92, 35.26],
    ["Dowa", -13.65, 33.93],
    ["Ntchisi", -13.37, 34.0],
    ["Mchinji", -13.8, 32.88],
    ["Rumphi", -11.02, 33.86],
    ["Chitipa", -9.7, 33.27],
    ["Nkhata Bay", -11.6, 34.3],
    ["Thyolo", -16.07, 35.14],
    ["Mwanza", -15.6, 34.52],
  ],
  AO: [
    ["Luanda", -8.83, 13.23],
    ["Huambo", -12.77, 15.73],
    ["Lobito", -12.58, 13.4],
    ["Benguela", -12.57, 13.39],
    ["Lubango", -14.92, 13.49],
    ["Malanje", -9.54, 16.34],
    ["Namibe", -15.2, 12.15],
    ["Cabinda", -5.55, 12.2],
    ["Uige", -7.61, 15.06],
    ["Menongue", -14.66, 17.69],
    ["Saurimo", -9.66, 20.39],
    ["Soyo", -6.13, 12.37],
    ["Lucapa", -8.42, 20.74],
    ["Dundo", -7.37, 20.83],
    ["Ondjiva", -17.07, 15.73],
    ["Sumbe", -11.21, 13.84],
    ["Caxito", -8.58, 13.66],
    ["Ndalatando", -9.3, 14.91],
    ["Kuito", -12.38, 16.93],
    ["Luena", -11.78, 19.92],
    ["Mbanza Kongo", -6.27, 14.24],
    ["Catumbela", -12.43, 13.55],
    ["Cuito Cuanavale", -15.17, 19.17],
    ["Caconda", -13.73, 15.07],
  ],
  TZ: [
    ["Dar es Salaam", -6.79, 39.21],
    ["Dodoma", -6.16, 35.75],
    ["Arusha", -3.37, 36.68],
    ["Mwanza", -2.52, 32.9],
    ["Zanzibar City", -6.16, 39.19],
    ["Mbeya", -8.91, 33.46],
    ["Moshi", -3.35, 37.34],
    ["Tanga", -5.07, 39.1],
    ["Mtwara", -10.27, 40.18],
    ["Kigoma", -4.88, 29.63],
    ["Morogoro", -6.82, 37.66],
    ["Iringa", -7.77, 35.69],
    ["Songea", -10.68, 35.65],
    ["Singida", -4.82, 34.74],
    ["Tabora", -5.02, 32.8],
    ["Shinyanga", -3.66, 33.42],
    ["Musoma", -1.5, 33.8],
    ["Bukoba", -1.33, 31.81],
    ["Sumbawanga", -7.96, 31.62],
    ["Lindi", -9.99, 39.71],
    ["Kilwa Masoko", -8.91, 39.51],
    ["Bagamoyo", -6.44, 38.9],
    ["Babati", -4.21, 35.75],
    ["Njombe", -9.34, 34.77],
    ["Mafia Island", -7.92, 39.67],
    ["Chake Chake", -5.25, 39.77],
    ["Mpanda", -6.34, 31.07],
    ["Kasulu", -4.58, 30.1],
    ["Lushoto", -4.79, 38.29],
  ],
  CD: [
    ["Kinshasa", -4.44, 15.27],
    ["Lubumbashi", -11.66, 27.48],
    ["Goma", -1.68, 29.22],
    ["Kisangani", 0.52, 25.19],
    ["Mbuji-Mayi", -6.15, 23.6],
    ["Kolwezi", -10.72, 25.47],
    ["Bukavu", -2.51, 28.86],
    ["Kananga", -5.9, 22.42],
    ["Matadi", -5.82, 13.46],
    ["Mbandaka", 0.05, 18.26],
    ["Kikwit", -5.04, 18.82],
    ["Tshikapa", -6.42, 20.8],
    ["Likasi", -10.98, 26.74],
    ["Kalemie", -5.93, 29.19],
    ["Uvira", -3.4, 29.14],
    ["Butembo", 0.12, 29.29],
    ["Beni", 0.5, 29.47],
    ["Bunia", 1.56, 30.25],
    ["Kindu", -2.95, 25.92],
    ["Boma", -5.85, 13.06],
    ["Gemena", 3.25, 19.77],
    ["Lisala", 2.15, 21.52],
    ["Isiro", 2.77, 27.62],
    ["Kamina", -8.74, 25.0],
    ["Kabinda", -6.14, 24.48],
    ["Bandundu", -3.32, 17.38],
    ["Inongo", -1.95, 18.27],
    ["Mwene-Ditu", -7.0, 23.45],
    ["Kasumbalesa", -12.26, 27.8],
    ["Kasongo", -4.45, 26.67],
  ],
  MG: [
    ["Antananarivo", -18.88, 47.51],
    ["Toamasina", -18.15, 49.4],
    ["Antsirabe", -19.87, 47.03],
    ["Mahajanga", -15.72, 46.32],
    ["Fianarantsoa", -21.45, 47.09],
    ["Toliara", -23.35, 43.67],
    ["Antsiranana", -12.28, 49.29],
    ["Antalaha", -14.9, 50.28],
    ["Sambava", -14.27, 50.17],
    ["Maroantsetra", -15.43, 49.74],
    ["Morondava", -20.29, 44.28],
    ["Fort-Dauphin", -25.03, 46.98],
    ["Manakara", -22.15, 48.02],
    ["Ambositra", -20.53, 47.25],
    ["Moramanga", -18.95, 48.2],
    ["Nosy Be", -13.41, 48.27],
    ["Ambanja", -13.68, 48.45],
    ["Ihosy", -22.4, 46.12],
    ["Maintirano", -18.06, 44.02],
    ["Sainte Marie", -17.0, 49.85],
  ],
  MU: [
    ["Port Louis", -20.16, 57.5],
    ["Curepipe", -20.32, 57.52],
    ["Vacoas-Phoenix", -20.3, 57.48],
    ["Quatre Bornes", -20.26, 57.48],
    ["Flic en Flac", -20.28, 57.37],
    ["Mahebourg", -20.41, 57.7],
    ["Rodrigues Island", -19.72, 63.43],
    ["Beau Bassin-Rose Hill", -20.23, 57.47],
    ["Triolet", -20.06, 57.55],
    ["Goodlands", -20.04, 57.64],
    ["Grand Baie", -20.01, 57.58],
    ["Souillac", -20.52, 57.52],
    ["Bel Ombre", -20.5, 57.4],
    ["Le Morne", -20.45, 57.32],
    ["Agalega", -10.42, 56.62],
  ],
  SC: [
    ["Victoria", -4.62, 55.45],
    ["Beau Vallon", -4.62, 55.43],
    ["Anse Boileau", -4.71, 55.49],
    ["Praslin", -4.32, 55.73],
    ["La Digue", -4.36, 55.83],
    ["Anse Royale", -4.74, 55.51],
    ["Takamaka", -4.77, 55.47],
    ["Baie Sainte Anne", -4.31, 55.76],
    ["Cascade", -4.66, 55.5],
    ["Mont Fleuri", -4.63, 55.46],
    ["Grand Anse Praslin", -4.31, 55.7],
    ["Silhouette Island", -4.48, 55.24],
    ["Bird Island", -3.72, 55.2],
  ],
  KM: [
    ["Moroni", -11.7, 43.26],
    ["Mutsamudu", -12.17, 44.4],
    ["Fomboni", -12.28, 43.74],
    ["Domoni", -12.26, 44.53],
    ["Mitsamiouli", -11.38, 43.29],
    ["Ouani", -12.13, 44.43],
    ["Iconi", -11.74, 43.21],
    ["Nioumachoua", -12.33, 43.69],
    ["Moya", -12.3, 44.3],
  ],
  DZ: [
    ["Algiers", 36.75, 3.06],
    ["Oran", 35.7, -0.63],
    ["Constantine", 36.37, 6.61],
    ["Annaba", 36.9, 7.77],
    ["Blida", 36.47, 2.83],
    ["Batna", 35.56, 6.17],
    ["Setif", 36.19, 5.41],
    ["Tamanrasset", 22.79, 5.53],
    ["Ghardaia", 32.49, 3.67],
    ["Bejaia", 36.75, 5.06],
    ["Tlemcen", 34.88, -1.32],
    ["Biskra", 34.85, 5.73],
  ],
  EG: [
    ["Cairo", 30.04, 31.24],
    ["Alexandria", 31.2, 29.92],
    ["Giza", 30.01, 31.21],
    ["Luxor", 25.69, 32.64],
    ["Aswan", 24.09, 32.9],
    ["Port Said", 31.27, 32.3],
    ["Suez", 29.97, 32.55],
    ["Hurghada", 27.26, 33.81],
    ["Sharm El Sheikh", 27.91, 34.33],
    ["Tanta", 30.79, 31.0],
    ["Mansoura", 31.04, 31.38],
    ["Asyut", 27.18, 31.18],
    ["Marsa Matruh", 31.35, 27.24],
  ],
  LY: [
    ["Tripoli", 32.89, 13.19],
    ["Benghazi", 32.12, 20.07],
    ["Misrata", 32.38, 15.09],
    ["Sabha", 27.04, 14.43],
    ["Tobruk", 32.08, 23.96],
    ["Sirte", 31.21, 16.59],
    ["Zawiya", 32.76, 12.73],
    ["Al Bayda", 32.76, 21.76],
    ["Ghat", 24.96, 10.17],
    ["Kufra", 24.2, 23.3],
  ],
  MA: [
    ["Rabat", 34.02, -6.84],
    ["Casablanca", 33.57, -7.59],
    ["Marrakesh", 31.63, -8.01],
    ["Fes", 34.03, -5.0],
    ["Tangier", 35.76, -5.83],
    ["Agadir", 30.43, -9.6],
    ["Meknes", 33.89, -5.55],
    ["Oujda", 34.68, -1.91],
    ["Tetouan", 35.57, -5.37],
    ["Laayoune", 27.15, -13.2],
    ["Ouarzazate", 30.92, -6.89],
    ["Essaouira", 31.51, -9.77],
    ["Chefchaouen", 35.17, -5.27],
  ],
  TN: [
    ["Tunis", 36.81, 10.18],
    ["Sfax", 34.74, 10.76],
    ["Sousse", 35.83, 10.64],
    ["Kairouan", 35.68, 10.1],
    ["Bizerte", 37.27, 9.87],
    ["Gabes", 33.88, 10.1],
    ["Tozeur", 33.92, 8.13],
    ["Djerba", 33.81, 10.86],
    ["Monastir", 35.78, 10.83],
    ["Tataouine", 32.93, 10.45],
  ],
  SD: [
    ["Khartoum", 15.5, 32.56],
    ["Omdurman", 15.64, 32.48],
    ["Port Sudan", 19.62, 37.22],
    ["Kassala", 15.45, 36.4],
    ["Nyala", 12.05, 24.88],
    ["El Obeid", 13.18, 30.22],
    ["Wad Madani", 14.4, 33.52],
    ["El Fasher", 13.63, 25.35],
    ["Atbara", 17.7, 33.99],
    ["Dongola", 19.17, 30.48],
    ["Kosti", 13.16, 32.66],
  ],
  MR: [
    ["Nouakchott", 18.08, -15.97],
    ["Nouadhibou", 20.93, -17.03],
    ["Kiffa", 16.62, -11.4],
    ["Atar", 20.52, -13.05],
    ["Rosso", 16.51, -15.81],
    ["Zouerate", 22.68, -12.46],
    ["Kaedi", 16.15, -13.51],
    ["Aleg", 17.05, -13.91],
    ["Ayoun el Atrous", 16.67, -9.62],
    ["Nema", 16.62, -7.26],
  ],
  BJ: [
    ["Porto-Novo", 6.5, 2.6],
    ["Cotonou", 6.37, 2.39],
    ["Parakou", 9.34, 2.63],
    ["Abomey-Calavi", 6.45, 2.35],
    ["Djougou", 9.71, 1.67],
    ["Bohicon", 7.18, 2.07],
    ["Natitingou", 10.3, 1.38],
    ["Ouidah", 6.37, 2.09],
    ["Kandi", 11.13, 2.94],
    ["Lokossa", 6.64, 1.72],
  ],
  BF: [
    ["Ouagadougou", 12.37, -1.52],
    ["Bobo-Dioulasso", 11.18, -4.3],
    ["Koudougou", 12.25, -2.36],
    ["Banfora", 10.63, -4.76],
    ["Ouahigouya", 13.58, -2.42],
    ["Dedougou", 12.46, -3.46],
    ["Fada Ngourma", 12.06, 0.35],
    ["Kaya", 13.09, -1.08],
    ["Dori", 14.03, -0.03],
    ["Tenkodogo", 11.78, -0.37],
  ],
  CV: [
    ["Praia", 14.93, -23.51],
    ["Mindelo", 16.89, -24.99],
    ["Santa Maria", 16.6, -22.9],
    ["Assomada", 15.1, -23.68],
    ["Espargos", 16.75, -22.94],
    ["Sal Rei", 16.18, -22.92],
    ["Tarrafal", 15.28, -23.75],
    ["Sao Filipe", 14.89, -24.5],
    ["Porto Novo", 17.02, -25.06],
    ["Pedra Badejo", 15.14, -23.54],
  ],
  CI: [
    ["Yamoussoukro", 6.83, -5.29],
    ["Abidjan", 5.36, -4.01],
    ["Bouake", 7.69, -5.03],
    ["Daloa", 6.88, -6.45],
    ["San-Pedro", 4.75, -6.64],
    ["Korhogo", 9.46, -5.63],
    ["Man", 7.41, -7.55],
    ["Gagnoa", 6.13, -5.95],
    ["Abengourou", 6.73, -3.5],
    ["Odienne", 9.51, -7.56],
    ["Bondoukou", 8.04, -2.8],
    ["Grand-Bassam", 5.2, -3.74],
  ],
  GM: [
    ["Banjul", 13.45, -16.58],
    ["Serekunda", 13.44, -16.68],
    ["Brikama", 13.27, -16.65],
    ["Bakau", 13.48, -16.68],
    ["Farafenni", 13.57, -15.6],
    ["Lamin", 13.34, -16.64],
    ["Basse Santa Su", 13.31, -14.21],
    ["Janjanbureh", 13.54, -14.77],
    ["Kerewan", 13.49, -16.09],
    ["Soma", 13.43, -15.53],
  ],
  GH: [
    ["Accra", 5.6, -0.19],
    ["Kumasi", 6.69, -1.62],
    ["Tamale", 9.4, -0.84],
    ["Takoradi", 4.9, -1.76],
    ["Cape Coast", 5.11, -1.25],
    ["Sunyani", 7.34, -2.33],
    ["Ho", 6.6, 0.47],
    ["Koforidua", 6.09, -0.26],
    ["Bolgatanga", 10.79, -0.85],
    ["Wa", 10.06, -2.51],
    ["Tema", 5.67, 0.02],
    ["Techiman", 7.59, -1.94],
  ],
  GN: [
    ["Conakry", 9.64, -13.58],
    ["Nzerekore", 7.76, -8.82],
    ["Kankan", 10.38, -9.31],
    ["Kindia", 10.06, -12.87],
    ["Labe", 11.32, -12.29],
    ["Boke", 10.94, -14.3],
    ["Mamou", 10.38, -12.09],
    ["Faranah", 10.04, -10.74],
    ["Siguiri", 11.42, -9.17],
    ["Kissidougou", 9.19, -10.1],
  ],
  GW: [
    ["Bissau", 11.86, -15.6],
    ["Bafata", 12.17, -14.66],
    ["Gabu", 12.28, -14.22],
    ["Cacheu", 12.28, -16.17],
    ["Bolama", 11.58, -15.47],
    ["Catio", 11.28, -15.25],
    ["Mansoa", 12.08, -15.32],
    ["Buba", 11.59, -14.99],
    ["Farim", 12.49, -15.22],
    ["Bissora", 12.22, -15.44],
  ],
  LR: [
    ["Monrovia", 6.3, -10.8],
    ["Gbarnga", 6.99, -9.47],
    ["Buchanan", 5.88, -10.05],
    ["Kakata", 6.53, -10.35],
    ["Harper", 4.38, -7.72],
    ["Voinjama", 8.42, -9.75],
    ["Zwedru", 6.07, -8.13],
    ["Greenville", 5.01, -9.04],
    ["Robertsport", 6.75, -11.37],
    ["Sanniquellie", 7.36, -8.71],
  ],
  ML: [
    ["Bamako", 12.64, -8.0],
    ["Sikasso", 11.32, -5.67],
    ["Mopti", 14.49, -4.2],
    ["Koutiala", 12.39, -5.46],
    ["Segou", 13.43, -6.26],
    ["Kayes", 14.45, -11.44],
    ["Gao", 16.27, -0.04],
    ["Timbuktu", 16.77, -3.01],
    ["Kidal", 18.44, 1.41],
    ["Djenne", 13.91, -4.55],
    ["Kati", 12.74, -8.07],
  ],
  NE: [
    ["Niamey", 13.51, 2.11],
    ["Zinder", 13.81, 8.99],
    ["Maradi", 13.5, 7.1],
    ["Agadez", 16.97, 7.99],
    ["Tahoua", 14.89, 5.27],
    ["Dosso", 13.05, 3.19],
    ["Diffa", 13.32, 12.61],
    ["Tillaberi", 14.21, 1.45],
    ["Arlit", 18.74, 7.39],
    ["Birni Nkonni", 13.8, 5.25],
  ],
  NG: [
    ["Abuja", 9.08, 7.4],
    ["Lagos", 6.52, 3.38],
    ["Kano", 12.0, 8.52],
    ["Ibadan", 7.38, 3.95],
    ["Port Harcourt", 4.82, 7.05],
    ["Benin City", 6.34, 5.63],
    ["Kaduna", 10.52, 7.44],
    ["Enugu", 6.44, 7.5],
    ["Maiduguri", 11.85, 13.16],
    ["Jos", 9.9, 8.86],
    ["Ilorin", 8.5, 4.55],
    ["Calabar", 4.95, 8.32],
    ["Owerri", 5.48, 7.03],
    ["Sokoto", 13.06, 5.24],
    ["Abeokuta", 7.16, 3.35],
    ["Warri", 5.52, 5.75],
    ["Yola", 9.21, 12.46],
    ["Akure", 7.25, 5.19],
    ["Uyo", 5.04, 7.93],
    ["Makurdi", 7.74, 8.52],
    ["Lokoja", 7.8, 6.74],
    ["Minna", 9.61, 6.55],
  ],
  SN: [
    ["Dakar", 14.72, -17.47],
    ["Touba", 14.85, -15.88],
    ["Thies", 14.79, -16.93],
    ["Saint-Louis", 16.02, -16.5],
    ["Kaolack", 14.15, -16.08],
    ["Ziguinchor", 12.58, -16.27],
    ["Tambacounda", 13.77, -13.67],
    ["Kolda", 12.89, -14.94],
    ["Mbour", 14.42, -16.97],
    ["Louga", 15.62, -16.22],
    ["Matam", 15.66, -13.26],
    ["Kedougou", 12.56, -12.17],
  ],
  SL: [
    ["Freetown", 8.48, -13.23],
    ["Bo", 7.96, -11.74],
    ["Kenema", 7.88, -11.19],
    ["Makeni", 8.89, -12.04],
    ["Koidu", 8.64, -10.97],
    ["Lunsar", 8.69, -12.53],
    ["Port Loko", 8.77, -12.79],
    ["Waterloo", 8.34, -13.07],
    ["Kabala", 9.59, -11.55],
    ["Bonthe", 7.53, -12.5],
  ],
  TG: [
    ["Lome", 6.13, 1.22],
    ["Sokode", 8.98, 1.14],
    ["Kara", 9.55, 1.19],
    ["Kpalime", 6.9, 0.63],
    ["Atakpame", 7.53, 1.12],
    ["Dapaong", 10.86, 0.21],
    ["Tsevie", 6.43, 1.21],
    ["Aneho", 6.23, 1.59],
    ["Bassar", 9.25, 0.78],
    ["Mango", 10.36, 0.47],
  ],
  BI: [
    ["Gitega", -3.43, 29.92],
    ["Bujumbura", -3.38, 29.36],
    ["Muyinga", -2.85, 30.34],
    ["Ngozi", -2.91, 29.83],
    ["Ruyigi", -3.48, 30.25],
    ["Kayanza", -2.92, 29.63],
    ["Bururi", -3.95, 29.62],
    ["Makamba", -4.13, 29.8],
    ["Rumonge", -3.97, 29.44],
    ["Cibitoke", -2.89, 29.12],
  ],
  DJ: [
    ["Djibouti", 11.59, 43.15],
    ["Ali Sabieh", 11.16, 42.71],
    ["Tadjoura", 11.79, 42.88],
    ["Obock", 11.97, 43.29],
    ["Dikhil", 11.1, 42.37],
    ["Arta", 11.53, 42.85],
  ],
  ER: [
    ["Asmara", 15.34, 38.93],
    ["Massawa", 15.61, 39.45],
    ["Keren", 15.78, 38.45],
    ["Assab", 13.01, 42.74],
    ["Mendefera", 14.89, 38.82],
    ["Barentu", 15.11, 37.59],
    ["Adi Keyh", 14.84, 39.38],
    ["Dekemhare", 15.07, 39.05],
    ["Nakfa", 16.66, 38.45],
    ["Teseney", 15.11, 36.65],
  ],
  ET: [
    ["Addis Ababa", 9.03, 38.74],
    ["Dire Dawa", 9.59, 41.86],
    ["Mekelle", 13.5, 39.47],
    ["Gondar", 12.6, 37.47],
    ["Bahir Dar", 11.59, 37.39],
    ["Hawassa", 7.06, 38.48],
    ["Jimma", 7.67, 36.83],
    ["Adama", 8.54, 39.27],
    ["Dessie", 11.13, 39.64],
    ["Harar", 9.31, 42.12],
    ["Jijiga", 9.35, 42.8],
    ["Arba Minch", 6.03, 37.55],
    ["Lalibela", 12.03, 39.04],
    ["Axum", 14.12, 38.72],
  ],
  KE: [
    ["Nairobi", -1.29, 36.82],
    ["Mombasa", -4.04, 39.67],
    ["Kisumu", -0.09, 34.77],
    ["Nakuru", -0.3, 36.07],
    ["Eldoret", 0.51, 35.27],
    ["Nyeri", -0.42, 36.95],
    ["Malindi", -3.22, 40.12],
    ["Garissa", -0.45, 39.65],
    ["Lamu", -2.27, 40.9],
    ["Kitale", 1.02, 35.0],
    ["Meru", 0.05, 37.65],
    ["Machakos", -1.52, 37.26],
    ["Kakamega", 0.28, 34.75],
    ["Lodwar", 3.12, 35.6],
    ["Wajir", 1.75, 40.06],
    ["Marsabit", 2.33, 37.99],
    ["Naivasha", -0.72, 36.43],
    ["Thika", -1.03, 37.07],
    ["Kericho", -0.37, 35.28],
  ],
  RW: [
    ["Kigali", -1.95, 30.06],
    ["Huye", -2.6, 29.74],
    ["Musanze", -1.5, 29.63],
    ["Rubavu", -1.7, 29.26],
    ["Muhanga", -2.08, 29.76],
    ["Rwamagana", -1.95, 30.43],
    ["Karongi", -2.06, 29.35],
    ["Gicumbi", -1.58, 30.07],
    ["Nyagatare", -1.3, 30.33],
    ["Rusizi", -2.48, 28.91],
  ],
  SO: [
    ["Mogadishu", 2.05, 45.32],
    ["Hargeisa", 9.56, 44.06],
    ["Kismayo", -0.36, 42.55],
    ["Berbera", 10.44, 45.01],
    ["Bosaso", 11.28, 49.18],
    ["Garowe", 8.41, 48.48],
    ["Baidoa", 3.12, 43.65],
    ["Beledweyne", 4.74, 45.2],
    ["Galkayo", 6.77, 47.43],
    ["Merca", 1.72, 44.77],
    ["Burao", 9.52, 45.53],
  ],
  SS: [
    ["Juba", 4.86, 31.57],
    ["Wau", 7.7, 28.0],
    ["Malakal", 9.53, 31.66],
    ["Yei", 4.09, 30.68],
    ["Bor", 6.21, 31.56],
    ["Aweil", 8.77, 27.4],
    ["Rumbek", 6.8, 29.68],
    ["Torit", 4.41, 32.57],
    ["Bentiu", 9.23, 29.83],
    ["Yambio", 4.57, 28.4],
    ["Nimule", 3.6, 32.06],
  ],
  UG: [
    ["Kampala", 0.35, 32.58],
    ["Entebbe", 0.05, 32.46],
    ["Gulu", 2.77, 32.3],
    ["Mbarara", -0.61, 30.65],
    ["Jinja", 0.42, 33.2],
    ["Mbale", 1.08, 34.18],
    ["Fort Portal", 0.66, 30.27],
    ["Arua", 3.02, 30.91],
    ["Lira", 2.25, 32.9],
    ["Masaka", -0.34, 31.73],
    ["Kabale", -1.25, 29.99],
    ["Soroti", 1.71, 33.61],
    ["Kasese", 0.18, 30.08],
    ["Moroto", 2.53, 34.66],
    ["Kitgum", 3.28, 32.89],
    ["Hoima", 1.43, 31.35],
  ],
  CM: [
    ["Yaounde", 3.87, 11.52],
    ["Douala", 4.05, 9.77],
    ["Garoua", 9.3, 13.4],
    ["Bamenda", 5.96, 10.15],
    ["Maroua", 10.59, 14.32],
    ["Bafoussam", 5.48, 10.42],
    ["Ngaoundere", 7.32, 13.58],
    ["Bertoua", 4.58, 13.68],
    ["Limbe", 4.02, 9.2],
    ["Kribi", 2.94, 9.91],
    ["Ebolowa", 2.9, 11.15],
    ["Buea", 4.16, 9.24],
    ["Kumba", 4.64, 9.45],
    ["Foumban", 5.72, 10.9],
  ],
  CF: [
    ["Bangui", 4.36, 18.56],
    ["Bimbo", 4.33, 18.52],
    ["Berberati", 4.26, 15.79],
    ["Bambari", 5.77, 20.67],
    ["Bouar", 5.95, 15.6],
    ["Bossangoa", 6.49, 17.45],
    ["Bria", 6.54, 21.99],
    ["Kaga-Bandoro", 6.99, 19.18],
    ["Mbaiki", 3.87, 17.99],
    ["Obo", 5.4, 26.49],
  ],
  TD: [
    ["Ndjamena", 12.13, 15.05],
    ["Moundou", 8.57, 16.08],
    ["Sarh", 9.15, 18.39],
    ["Abeche", 13.83, 20.83],
    ["Kelo", 9.31, 15.8],
    ["Koumra", 8.91, 17.55],
    ["Pala", 9.37, 14.91],
    ["Am Timan", 11.03, 20.28],
    ["Bongor", 10.28, 15.37],
    ["Mongo", 12.18, 18.69],
    ["Faya-Largeau", 17.93, 19.11],
  ],
  CG: [
    ["Brazzaville", -4.27, 15.28],
    ["Pointe-Noire", -4.78, 11.86],
    ["Dolisie", -4.2, 12.67],
    ["Nkayi", -4.18, 13.29],
    ["Impfondo", 1.62, 18.07],
    ["Ouesso", 1.62, 16.05],
    ["Owando", -0.48, 15.9],
    ["Madingou", -4.15, 13.55],
    ["Sibiti", -3.68, 13.35],
    ["Kinkala", -4.36, 14.76],
  ],
  GQ: [
    ["Malabo", 3.75, 8.78],
    ["Bata", 1.86, 9.77],
    ["Ebebiyin", 2.15, 11.34],
    ["Mongomo", 1.63, 11.31],
    ["Luba", 3.46, 8.55],
    ["Evinayong", 1.44, 10.57],
    ["Mbini", 1.58, 9.62],
    ["Annobon", -1.43, 5.63],
  ],
  GA: [
    ["Libreville", 0.42, 9.47],
    ["Port-Gentil", -0.72, 8.78],
    ["Franceville", -1.63, 13.58],
    ["Oyem", 1.6, 11.58],
    ["Moanda", -1.57, 13.2],
    ["Lambarene", -0.7, 10.24],
    ["Tchibanga", -2.85, 11.03],
    ["Mouila", -1.87, 11.06],
    ["Koulamoutou", -1.13, 12.47],
    ["Makokou", 0.57, 12.87],
    ["Bitam", 2.08, 11.5],
  ],
  ST: [
    ["Sao Tome", 0.34, 6.73],
    ["Santo Antonio", 1.64, 7.42],
    ["Neves", 0.36, 6.55],
    ["Trindade", 0.28, 6.66],
    ["Santana", 0.28, 6.74],
    ["Guadalupe", 0.37, 6.65],
    ["Porto Alegre", 0.04, 6.52],
  ],
};

const ICONS = {
  sunny:
    '<svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2"><circle cx="12" cy="12" r="4" fill="#FFD700"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  partly:
    '<svg viewBox="0 0 24 24" fill="none"><circle cx="8.5" cy="8.5" r="4" fill="#FFD700" stroke="#FFD700" stroke-width="1.5"/><path d="M8.5 1.5v1.5M1.5 8.5H3M3.6 3.6l1 1M13.4 3.6l-1 1" stroke="#FFD700" stroke-width="1.5" stroke-linecap="round"/><path transform="translate(2.5 5) scale(.8)" d="M7 18a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 10 3.5 3.5 0 0 1 18 17H7z" fill="#fff"/></svg>',
  cloudy:
    '<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 18a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 10 3.5 3.5 0 0 1 18 17H7z"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 15a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 7 3.5 3.5 0 0 1 18 14H7z"/><path d="M8 18l-1 3M13 18l-1 3M18 18l-1 3" stroke="#38bdf8" stroke-width="2"/></svg>',
  drizzle:
    '<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 15a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 7 3.5 3.5 0 0 1 18 14H7z"/><path d="M8 18v2M13 18v2M18 18v2" stroke="#38bdf8" stroke-width="2"/></svg>',
  fog: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 8h18M3 12h18M3 16h12M3 20h18"/></svg>',
  snow: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 2v20M4 6l16 12M20 6L4 18M12 2l-2 3M12 2l2 3M12 22l-2-3M12 22l2-3"/></svg>',
  thunder:
    '<svg viewBox="0 0 24 24" fill="#FFD700"><path d="M7 14a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 6 3.5 3.5 0 0 1 18 13H7z"/><path d="M13 12l-3 5h4l-3 5" stroke="#FFD700" stroke-width="2" fill="none"/></svg>',
};

function getWeatherInfo(code, cloud) {
  if (code <= 3) {
    // Use the real cloud cover % when we have it, otherwise fall back to the weather code
    let level;
    if (typeof cloud === "number")
      level = cloud < 15 ? 0 : cloud < 40 ? 1 : cloud < 65 ? 2 : cloud < 88 ? 3 : 4;
    else level = [0, 1, 2, 4][code];
    return [
      { label: "Sunny", bg: "bg-sunny", icon: ICONS.sunny, effect: "sun" },
      { label: "Mostly Sunny", bg: "bg-sunny", icon: ICONS.partly, effect: "partly" },
      { label: "Partly Cloudy", bg: "bg-cloudy", icon: ICONS.partly, effect: "partly" },
      { label: "Mostly Cloudy", bg: "bg-cloudy", icon: ICONS.partly, effect: "partly" },
      { label: "Cloudy", bg: "bg-cloudy", icon: ICONS.cloudy, effect: "cloud" },
    ][level];
  }
  if (code === 45 || code === 48)
    return { label: "Foggy", bg: "bg-fog", icon: ICONS.fog, effect: "fog" };
  if (code === 51 || code === 53 || code === 55)
    return {
      label: "Drizzle",
      bg: "bg-drizzle",
      icon: ICONS.drizzle,
      effect: "drizzle",
    };
  if (
    code === 61 ||
    code === 63 ||
    code === 65 ||
    code === 80 ||
    code === 81 ||
    code === 82
  )
    return {
      label: "Raining",
      bg: "bg-rain",
      icon: ICONS.rain,
      effect: "rain",
    };
  if (
    code === 71 ||
    code === 73 ||
    code === 75 ||
    code === 77 ||
    code === 85 ||
    code === 86
  )
    return {
      label: "Snowing",
      bg: "bg-snow",
      icon: ICONS.snow,
      effect: "snow",
    };
  if (code === 95 || code === 96 || code === 99)
    return {
      label: "Thunderstorm",
      bg: "bg-thunder",
      icon: ICONS.thunder,
      effect: "thunder",
    };
  return {
    label: "Cloudy",
    bg: "bg-cloudy",
    icon: ICONS.cloudy,
    effect: "cloud",
  };
}

function setEffect(effect) {
  const rain = document.getElementById("rain"),
    snow = document.getElementById("snow"),
    sun = document.getElementById("sun"),
    light = document.getElementById("lightning"),
    c1 = document.getElementById("c1"),
    c2 = document.getElementById("c2"),
    c3 = document.getElementById("c3");
  rain.className = "rain";
  snow.className = "snow";
  sun.className = "sun-anim";
  light.className = "lightning";
  [c1, c2, c3].forEach((c) => (c.style.display = "block"));
  if (effect === "rain" || effect === "drizzle") rain.className = "rain show";
  if (effect === "snow") snow.className = "snow show";
  if (effect === "sun") {
    sun.className = "sun-anim show";
    [c1, c2, c3].forEach((c) => (c.style.display = "none"));
  }
  if (effect === "partly") sun.className = "sun-anim show";
  if (effect === "thunder") light.className = "lightning show";
  if (effect === "fog") [c1, c2, c3].forEach((c) => (c.style.opacity = "1"));
}

function loadCities() {
  const cc = document.getElementById("country").value;
  const sel = document.getElementById("city");
  sel.innerHTML = DATA[cc]
    .map((c) => `<option value="${c[1]},${c[2]}">${c[0]}</option>`)
    .join("");
}

function render7Days(daily, displayName, countryName) {
  document.getElementById("forecastCity").textContent =
    displayName + ", " + countryName;
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  document.getElementById("days").innerHTML = daily.time
    .map((dateStr, i) => {
      const d = new Date(dateStr + "T12:00:00");
      const label =
        i === 0 ? "Today" : i === 1 ? "Tomorrow" : dayNames[d.getDay()];
      const dateLabel = d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      });
      const info = getWeatherInfo(daily.weather_code[i]);
      return `<div class="day ${i === 0 ? "today" : ""}">
      <small>${label}</small><br><small>${dateLabel}</small>
      ${info.icon}
      <div class="max">${Math.round(daily.temperature_2m_max[i])}°</div>
      <div class="min">${Math.round(daily.temperature_2m_min[i])}°</div>
      <div class="lbl">${info.label}</div>
      <div class="rainp">Rain: ${daily.precipitation_sum[i]} mm</div>
    </div>`;
    })
    .join("");
}

async function fetchWeather(lat, lon, displayName, countryName, isLive = true) {
  if (!isLive) document.body.classList.add("is-offline");
  else document.body.classList.remove("is-offline");

  let cloud,
    code = 61,
    temp = 18,
    wind = 22,
    hum = 86,
    rainAmt = 12,
    hoursData = [],
    dailyData = null;

  if (isLive) {
    try {
      // THIS IS WHAT GETS TODAY + TOMORROW + 7 DAYS - forecast_days=7 + daily=
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,cloud_cover&hourly=temperature_2m,weather_code,cloud_cover&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=7&wind_speed_unit=kmh&timezone=auto`;
      const res = await fetch(url);
      const d = await res.json();
      code = d.current.weather_code;
      cloud = d.current.cloud_cover;
      temp = Math.round(d.current.temperature_2m);
      wind = Math.round(d.current.wind_speed_10m);
      hum = d.current.relative_humidity_2m;
      rainAmt = d.current.precipitation;
      hoursData = d.hourly.time
        .slice(0, 12)
        .map((t, i) => ({
          time: t.slice(11, 16),
          code: d.hourly.weather_code[i],
          cloud: d.hourly.cloud_cover[i],
          temp: Math.round(d.hourly.temperature_2m[i]),
        }));
      dailyData = d.daily;
    } catch (e) {
      return fetchWeather(lat, lon, displayName, countryName, false);
    }
  } else {
    hoursData = [
      { time: "06:00", code: 61, temp: 16 },
      { time: "09:00", code: 61, temp: 17 },
      { time: "12:00", code: 61, temp: 18 },
      { time: "15:00", code: 63, temp: 19 },
      { time: "18:00", code: 3, temp: 17 },
      { time: "21:00", code: 3, temp: 15 },
    ];
    // Offline demo 7 days
    const today = new Date();
    dailyData = {
      time: [],
      weather_code: [61, 0, 3, 61, 1, 3, 0],
      temperature_2m_max: [19, 24, 22, 20, 25, 23, 26],
      temperature_2m_min: [15, 16, 15, 14, 16, 15, 17],
      precipitation_sum: [12, 0, 1, 8, 0, 2, 0],
    };
    for (let i = 0; i < 7; i++) {
      const dd = new Date(today);
      dd.setDate(today.getDate() + i);
      dailyData.time.push(dd.toISOString().slice(0, 10));
    }
  }

  const info = getWeatherInfo(code, cloud);
  document.getElementById("weatherBg").className = "weather-bg " + info.bg;
  setEffect(info.effect);
  document.getElementById("bigIcon").innerHTML = info.icon;
  document.getElementById("temp").textContent = temp + "°C";
  document.getElementById("cityName").textContent =
    displayName + " - " + info.label + (isLive ? "" : " - Offline Demo");
  document.getElementById("countryText").textContent = countryName;
  document.getElementById("rainVal").textContent = rainAmt + " mm/h";
  document.getElementById("windVal").textContent = wind + " km/h";
  document.getElementById("humVal").textContent = hum + "%";
  document.getElementById("hours").innerHTML = hoursData
    .map((h) => {
      const hi = getWeatherInfo(h.code, h.cloud);
      return `<div class="hour"><span>${h.time}</span><b>${h.temp}°C</b>${hi.icon}<span>${hi.label}</span></div>`;
    })
    .join("");
  render7Days(dailyData, displayName, countryName);
}

function getFromSelect() {
  const cc = document.getElementById("country").value;
  const countryName =
    document.getElementById("country").options[
      document.getElementById("country").selectedIndex
    ].text;
  const citySel = document.getElementById("city");
  const cityName = citySel.options[citySel.selectedIndex].text;
  const [lat, lon] = citySel.value.split(",");
  fetchWeather(lat, lon, cityName, countryName, true);
}

function countryNameFor(cc, fallback) {
  const opt = document.querySelector(`#country option[value="${cc}"]`);
  return opt ? opt.text : fallback || "Africa";
}

// Turn GPS coordinates into a place name (e.g. Johannesburg)
async function placeNameFor(lat, lon) {
  try {
    const r = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
    );
    const j = await r.json();
    const name = j.city || j.locality || j.principalSubdivision;
    if (name)
      return {
        name,
        country: countryNameFor(j.countryCode, j.countryName),
      };
  } catch (e) {}
  // Fallback: nearest city from our own list (within 60 km)
  let best = null,
    bestDist = Infinity;
  for (const cc in DATA) {
    for (const c of DATA[cc]) {
      const dy = (c[1] - lat) * 111;
      const dx = (c[2] - lon) * 111 * Math.cos((lat * Math.PI) / 180);
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < bestDist) {
        bestDist = d;
        best = { name: c[0], country: countryNameFor(cc) };
      }
    }
  }
  if (best && bestDist < 60) return best;
  return { name: "Your Location", country: "Africa" };
}

function useMyLocation() {
  if (!navigator.geolocation)
    return fetchWeather(-17.82, 31.05, "Harare", "Zimbabwe", false);
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      const place = await placeNameFor(latitude, longitude);
      fetchWeather(latitude, longitude, place.name, place.country, true);
    },
    () => fetchWeather(-17.82, 31.05, "Harare", "Zimbabwe", false),
  );
}

function toggleMode() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("modeText").textContent = isDark ? "Light" : "Dark";
}

let gridToken = 0;

function selectCity(cc, i) {
  const countrySel = document.getElementById("country");
  countrySel.value = cc;
  loadCities();
  document.getElementById("city").selectedIndex = i;
  getFromSelect();
  document.getElementById("resultBox").scrollIntoView({ behavior: "smooth" });
}

async function loadGrid() {
  const cc = document.getElementById("country").value;
  const list = DATA[cc];
  const token = ++gridToken;

  document.getElementById("grid").innerHTML = list
    .map(
      (c, i) => `
    <div class="card" onclick="selectCity('${cc}', ${i})">
      <h3>${c[0]}</h3><div class="t" id="t-${i}">--°C</div><p id="p-${i}">Loading...</p>
      <div class="mini"><span id="w-${i}">-- km/h</span><span id="h-${i}">--%</span></div>
    </div>`,
    )
    .join("");

  try {
    // One request for every city in the country (Open-Meteo accepts comma-separated coordinates)
    const lats = list.map((c) => c[1]).join(",");
    const lons = list.map((c) => c[2]).join(",");
    const r = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,cloud_cover&wind_speed_unit=kmh&timezone=auto`,
    );
    const json = await r.json();
    if (token !== gridToken) return; // user switched country meanwhile
    const results = Array.isArray(json) ? json : [json];
    results.forEach((d, i) => {
      const info = getWeatherInfo(d.current.weather_code, d.current.cloud_cover);
      document.getElementById(`t-${i}`).textContent =
        Math.round(d.current.temperature_2m) + "°C";
      document.getElementById(`p-${i}`).textContent = info.label;
      document.getElementById(`w-${i}`).textContent =
        Math.round(d.current.wind_speed_10m) + " km/h";
      document.getElementById(`h-${i}`).textContent =
        d.current.relative_humidity_2m + "%";
    });
  } catch (e) {
    if (token !== gridToken) return;
    list.forEach((c, i) => {
      const p = document.getElementById(`p-${i}`);
      if (p) p.textContent = "Offline";
    });
  }
}

loadCities();
fetchWeather(-17.82, 31.05, "Harare", "Zimbabwe", true);
loadGrid();
document.getElementById("country").addEventListener("change", loadGrid);

async function searchPlace() {
  const q = document.getElementById("placeSearch").value.trim();
  const box = document.getElementById("searchResults");
  const selectedCC = document.getElementById("country").value;
  box.innerHTML = "";
  if (q.length < 2) return;
  const say = (t) => {
    box.innerHTML = "";
    const m = document.createElement("div");
    m.className = "sr-msg";
    m.textContent = t;
    box.appendChild(m);
  };
  say("Searching...");
  try {
    // Search the whole world, then keep only African places (country codes from DATA)
    const r = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=100&language=en&format=json`,
    );
    const j = await r.json();
    box.innerHTML = "";
    const found = (j.results || [])
      .filter(
        (p) =>
          DATA[(p.country_code || "").toUpperCase()] &&
          !(p.feature_code || "").startsWith("AIR"), // skip airports, air bases, heliports
      )
      // selected country first, then towns and cities before other features
      .sort(
        (a, b) =>
          (b.country_code === selectedCC) - (a.country_code === selectedCC) ||
          (b.feature_code || "").startsWith("PPL") -
            (a.feature_code || "").startsWith("PPL"),
      )
      .slice(0, 10);
    if (!found.length) {
      say("No place found in Africa. Check the spelling.");
      return;
    }
    found.forEach((p) => {
      const b = document.createElement("button");
      b.className = "sr-item";
      b.textContent =
        p.name + (p.admin1 ? ", " + p.admin1 : "") + ", " + p.country;
      b.onclick = () => {
        box.innerHTML = "";
        fetchWeather(p.latitude, p.longitude, p.name, p.country, true);
        document.getElementById("resultBox").scrollIntoView({ behavior: "smooth" });
      };
      box.appendChild(b);
    });
  } catch (e) {
    say("Search needs an internet connection.");
  }
}

document.getElementById("placeSearch").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchPlace();
});
document.getElementById("country").addEventListener("change", () => {
  document.getElementById("searchResults").innerHTML = "";
});
