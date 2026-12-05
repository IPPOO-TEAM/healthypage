import type { Pic } from './base';
import { th, og, cc } from './base';

/* Photos des fiches ajoutées (4 par plante : héros + 3 vues de galerie).
   Source : Wikimedia Commons ; espèce vérifiée par la catégorie botanique ;
   aucune photo répétée d’une fiche à l’autre ni avec les 12 fiches vedettes. */
export type PicSet = { hero: Pic; gallery: Pic[] };

const P = (src: string, alt: string, caption: string, author: string, license: string, file: string): Pic =>
  ({ src, alt, caption, credit: cc(author, license, file) });

export const PICS: Record<string, PicSet> = {
  'karite': {
    hero: P(th('b/ba', 'Arbre_%C3%A0_karit%C3%A9_en_pays_otammari_%281%29.jpg', 1920), 'Karité au port étalé dans un champ du pays otammari, au Bénin', 'Karité en pays otammari, Bénin', 'Ji-Elle', 'CC BY-SA 4.0', 'Arbre_%C3%A0_karit%C3%A9_en_pays_otammari_%281%29.jpg'),
    gallery: [
      P(th('2/24', 'Fruit_du_karit%C3%A9_%28Vittelaria_paradoxa%29.jpg', 1280), 'Fruits verts de karité dans une bassine', 'Fruits frais, à la pulpe sucrée', 'Akouete', 'CC BY-SA 4.0', 'Fruit_du_karit%C3%A9_%28Vittelaria_paradoxa%29.jpg'),
      P(th('f/fe', 'Home_of_Shear_butter.jpg', 1280), 'Femme triant des noix de karité devant les foyers de transformation', 'Atelier de transformation des noix', 'Julius Mortsi', 'CC BY-SA 4.0', 'Home_of_Shear_butter.jpg'),
      P(th('f/f1', 'Shea_butter_1.jpg', 1280), 'Tas de noix de karité séchées', 'Noix séchées, avant le décorticage', 'Amuzujoe', 'CC BY-SA 4.0', 'Shea_butter_1.jpg'),
    ],
  },
  'nere': {
    hero: P(th('5/56', 'Atakora-Parkia_biglobosa.jpg', 1920), 'Néré au houppier étalé dans une savane de l’Atakora', 'Néré dans l’Atakora, Bénin', 'Ji-Elle', 'CC BY-SA 4.0', 'Atakora-Parkia_biglobosa.jpg'),
    gallery: [
      P(th('6/66', 'Fleur_de_n%C3%A9er%C3%A9.jpg', 1280), 'Inflorescence rouge en boule du néré', 'Inflorescence en boule, pollinisée par les chauves-souris', 'Masséni Héma', 'CC BY-SA 4.0', 'Fleur_de_n%C3%A9er%C3%A9.jpg'),
      P(th('1/1b', 'Atakora-Parkia_biglobosa_%282%29.jpg', 1280), 'Gousses brunes de néré pendant sous les branches', 'Gousses mûres en saison sèche', 'Ji-Elle', 'CC BY-SA 4.0', 'Atakora-Parkia_biglobosa_%282%29.jpg'),
      P(th('a/a9', 'Soumbala_burkinab%C3%A8.jpg', 1280), 'Boules de soumbala dans une bassine', 'Soumbala, le condiment fermenté', 'Jacoma226', 'CC BY-SA 4.0', 'Soumbala_burkinab%C3%A8.jpg'),
    ],
  },
  'tamarinier': {
    hero: P(th('0/01', '%E0%B4%AA%E0%B5%81%E0%B4%B3%E0%B4%BF%E0%B4%AE%E0%B4%B0%E0%B4%82.JPG', 1920), 'Grand tamarinier au feuillage dense', 'Tamarinier adulte, à la cime arrondie', 'Dr. Ajay Balachandran', 'CC BY-SA 3.0', '%E0%B4%AA%E0%B5%81%E0%B4%B3%E0%B4%BF%E0%B4%AE%E0%B4%B0%E0%B4%82.JPG'),
    gallery: [
      P(th('c/cd', 'Tamarind_fruits_%28Tamarindus_indica_%27Si_Thong%27%29.jpg', 1280), 'Gousses de tamarin et graines brunes', 'Gousses et graines de tamarin', 'Ivar Leidus', 'CC BY-SA 4.0', 'Tamarind_fruits_%28Tamarindus_indica_%27Si_Thong%27%29.jpg'),
      P(th('9/9a', 'Tamarind_flower_vijayanrajapuram_01.jpg', 1280), 'Fleurs jaune pâle veinées de rouge du tamarinier', 'Fleurs du tamarinier', 'Vijayanrajapuram', 'CC BY-SA 4.0', 'Tamarind_flower_vijayanrajapuram_01.jpg'),
      P(th('c/cc', 'Thai_fruit_220215_Tamarind_%E0%B8%A1%E0%B8%B0%E0%B8%82%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%A7%E0%B8%B2%E0%B8%99_003.jpg', 1280), 'Gousses de tamarin ouvertes laissant voir la pulpe', 'Pulpe acidulée sous la coque cassante', 'Mattis', 'CC BY-SA 4.0', 'Thai_fruit_220215_Tamarind_%E0%B8%A1%E0%B8%B0%E0%B8%82%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%A7%E0%B8%B2%E0%B8%99_003.jpg'),
    ],
  },
  'dattier-du-desert': {
    hero: P(th('5/50', 'Transformation_de_la_noix_du_balanites_aegyptiaca_%C3%A0_Dan_Saga_%2CR%C3%A9gion_Maradi._04.jpg', 1920), 'Dattier du désert dans un paysage sahélien de la région de Maradi', 'Dattier du désert, région de Maradi, Niger', 'Tawaye', 'CC BY-SA 4.0', 'Transformation_de_la_noix_du_balanites_aegyptiaca_%C3%A0_Dan_Saga_%2CR%C3%A9gion_Maradi._04.jpg'),
    gallery: [
      P(th('2/2d', 'B%C3%A9nin-Balanites_aegyptiaca_%281%29.jpg', 1280), 'Ramure épineuse de balanites au Bénin', 'Rameaux épineux, Bénin', 'Ji-Elle', 'CC BY-SA 4.0', 'B%C3%A9nin-Balanites_aegyptiaca_%281%29.jpg'),
      P(th('b/bb', 'Transformation_de_la_noix_du_balanites_aegyptiaca_%C3%A0_Dan_Saga_%2CR%C3%A9gion_Maradi._02.jpg', 1280), 'Noix de balanites dans une bassine et un sac', 'Noix collectées pour la transformation, Niger', 'Tawaye', 'CC BY-SA 4.0', 'Transformation_de_la_noix_du_balanites_aegyptiaca_%C3%A0_Dan_Saga_%2CR%C3%A9gion_Maradi._02.jpg'),
      P(th('6/6a', 'B%C3%A9nin-Balanites_aegyptiaca_%283%29.jpg', 1280), 'Fruit de balanites posé au sol', 'Fruit mûr, à la pulpe sucrée', 'Ji-Elle', 'CC BY-SA 4.0', 'B%C3%A9nin-Balanites_aegyptiaca_%283%29.jpg'),
    ],
  },
  'cailcedrat': {
    hero: P(th('9/95', 'Khaya_senegalensis_at_Giza_Zoo_by_Hatem_Moushir_1.JPG', 1920), 'Tronc et feuillage d’un caïlcédrat', 'Caïlcédrat adulte, au tronc puissant', 'Hatem Moushir', 'CC BY-SA 3.0', 'Khaya_senegalensis_at_Giza_Zoo_by_Hatem_Moushir_1.JPG'),
    gallery: [
      P(th('6/60', 'Khaya_senegalensis_Fanling_Station.jpg', 1280), 'Cime d’un caïlcédrat vue depuis le pied de l’arbre', 'Cime dense au feuillage persistant', 'Geographer', 'CC BY-SA 4.0', 'Khaya_senegalensis_Fanling_Station.jpg'),
      P(th('a/a7', 'Feuilles_de_ca%C3%AFlc%C3%A9drat_%C3%A0_l%27UAC.jpg', 1280), 'Feuilles composées de caïlcédrat sur le campus de l’UAC', 'Feuilles composées, Abomey-Calavi, Bénin', 'Rachad sanoussi', 'CC BY-SA 4.0', 'Feuilles_de_ca%C3%AFlc%C3%A9drat_%C3%A0_l%27UAC.jpg'),
      P(th('b/bc', 'HK_CH_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_tree_truck_December_2025_N13P_03.jpg', 1280), 'Écorce écailleuse d’un tronc de caïlcédrat', 'Écorce écailleuse, très amère', 'BASIOO OOMW10 H00CA', 'CC0', 'HK_CH_%E4%B8%AD%E7%92%B0_Central_%E5%BE%B7%E8%BC%94%E9%81%93%E4%B8%AD_Des_Voeux_Road_Central_tree_truck_December_2025_N13P_03.jpg'),
    ],
  },
  'guiera': {
    hero: P(th('4/4e', 'Guiera_senegalensis_Bazan.jpg', 1920), 'Rameau de guiera aux feuilles gris-vert', 'Feuillage gris-vert du guiera', 'Samantha Bazan', 'CC BY-SA 2.0 fr', 'Guiera_senegalensis_Bazan.jpg'),
    gallery: [
      P(th('e/e1', 'Guiera_senegalensis_Piry_1.jpg', 1280), 'Buissons de guiera sur un sol sableux', 'Buissons dans une jachère sahélienne', 'Sylvain Piry', 'CC BY-SA 2.0 fr', 'Guiera_senegalensis_Piry_1.jpg'),
      P(th('8/89', 'Guiera_senegalensis_MS_1357.JPG', 1280), 'Fleur en pompon et feuilles de guiera', 'Inflorescence en pompon', 'Marco Schmidt', 'CC BY-SA 3.0', 'Guiera_senegalensis_MS_1357.JPG'),
      P(th('3/3e', 'Guiera_senegalensis_Piry_2.jpg', 1280), 'Inflorescences jaune pâle de guiera', 'Floraison en saison sèche', 'Sylvain Piry', 'CC BY-SA 2.0 fr', 'Guiera_senegalensis_Piry_2.jpg'),
    ],
  },
  'gommier': {
    hero: P(th('7/73', 'Senegalia_senegal_kz04.jpg', 1920), 'Gommier aux branches épineuses sur fond de ciel', 'Gommier en milieu aride', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Senegalia_senegal_kz04.jpg'),
    gallery: [
      P(th('f/f4', 'Acacia_Senegalia_%2851876192447%29.jpg', 1280), 'Feuilles composées, épines et boutons floraux du gommier', 'Feuilles fines et épines crochues', 'Dinesh Valke', 'CC BY-SA 2.0', 'Acacia_Senegalia_%2851876192447%29.jpg'),
      P(th('3/33', 'Acacia_Senegalia_%2851876192932%29.jpg', 1280), 'Rameaux de gommier chargés de fruits', 'Rameaux fructifères', 'Dinesh Valke', 'CC BY-SA 2.0', 'Acacia_Senegalia_%2851876192932%29.jpg'),
      P(th('f/f7', 'ASC_Leiden_-_J._Th._Broekhuijse_Collection_-_01_-_105_-_Two_hands_grind_gum_arabic_with_a_metal_rod_on_a_pink_stone_in_a_blue_ring_-_Burkina_Faso%2C_prob._1970-1971.jpg', 1280), 'Deux mains broyant de la gomme arabique sur une pierre', 'Gomme arabique broyée à la main, Burkina Faso', 'Jan Broekhuijse', 'CC BY-SA 4.0', 'ASC_Leiden_-_J._Th._Broekhuijse_Collection_-_01_-_105_-_Two_hands_grind_gum_arabic_with_a_metal_rod_on_a_pink_stone_in_a_blue_ring_-_Burkina_Faso%2C_prob._1970-1971.jpg'),
    ],
  },
  'maniguette': {
    hero: P(th('3/3d', 'Grains_of_paradise_%28Aframomum_melegueta%29.jpg', 1920), 'Graines de maniguette entassées', 'Graines de paradis', 'Shaddiii', 'CC BY-SA 3.0', 'Grains_of_paradise_%28Aframomum_melegueta%29.jpg'),
    gallery: [
      P(th('e/e1', 'Gousse_de_poivre_de_Guin%C3%A9e_ou_de_maniguette_ou_de_graine_de_paradis_ou_%28ou_encore_atakoun_au_B%C3%A9nin%29.jpg', 1280), 'Gousse séchée de maniguette', 'Gousse séchée, Bénin', 'Adoscam', 'CC BY-SA 4.0', 'Gousse_de_poivre_de_Guin%C3%A9e_ou_de_maniguette_ou_de_graine_de_paradis_ou_%28ou_encore_atakoun_au_B%C3%A9nin%29.jpg'),
      P(th('6/6f', 'Graines_d%C3%A9cortiqu%C3%A9es_de_gousse_de_poivre_de_Guin%C3%A9e_ou_de_maniguette_ou_de_graine_de_paradis_ou_%28ou_encore_atakoun_au_B%C3%A9nin%29.jpg', 1280), 'Gousse de maniguette ouverte et graines', 'Gousse ouverte et graines', 'Adoscam', 'CC BY-SA 4.0', 'Graines_d%C3%A9cortiqu%C3%A9es_de_gousse_de_poivre_de_Guin%C3%A9e_ou_de_maniguette_ou_de_graine_de_paradis_ou_%28ou_encore_atakoun_au_B%C3%A9nin%29.jpg'),
      P(th('8/81', 'Graines_d%C3%A9cortiqu%C3%A9es_de_gousse_ou_de_poivre_de_Guin%C3%A9e_ou_de_maniguette_ou_de_graine_de_paradis_ou_%28ou_encore_atakoun_au_B%C3%A9nin%29_sur_un_fond_blanc.jpg', 1280), 'Graines de maniguette décortiquées', 'Graines décortiquées', 'Adoscam', 'CC BY-SA 4.0', 'Graines_d%C3%A9cortiqu%C3%A9es_de_gousse_ou_de_poivre_de_Guin%C3%A9e_ou_de_maniguette_ou_de_graine_de_paradis_ou_%28ou_encore_atakoun_au_B%C3%A9nin%29_sur_un_fond_blanc.jpg'),
    ],
  },
  'poivre-de-selim': {
    hero: P(th('c/c3', 'Jardin_des_plantees_et_de_la_nature_de_Porto_Novo_20.jpg', 1920), 'Poivre de Sélim et sa plaque d’identification au Jardin des plantes de Porto-Novo', 'Jardin des plantes et de la nature, Porto-Novo', 'Okouneva Olga', 'CC BY-SA 4.0', 'Jardin_des_plantees_et_de_la_nature_de_Porto_Novo_20.jpg'),
    gallery: [
      P(th('f/fd', 'Grains_of_Selim_on_sale_at_the_Monday_Market_in_Kakuri%2C_Kaduna_01.jpg', 1280), 'Sac de gousses de poivre de Sélim au marché', 'Gousses fumées vendues au marché, Kaduna', 'Kambai Akau', 'CC BY-SA 4.0', 'Grains_of_Selim_on_sale_at_the_Monday_Market_in_Kakuri%2C_Kaduna_01.jpg'),
      P(th('5/57', 'Poivre_de_guinee_-_JPN_03.jpg', 1280), 'Jeune plant de poivre de Sélim', 'Jeune plant, Bénin', 'Richmond Dakpogan', 'CC BY-SA 4.0', 'Poivre_de_guinee_-_JPN_03.jpg'),
      P(th('5/51', 'Grains_of_Selim_in_a_basket.jpg', 1280), 'Panier de gousses noires de poivre de Sélim', 'Gousses séchées en panier', 'Halima Waziri', 'CC BY-SA 4.0', 'Grains_of_Selim_in_a_basket.jpg'),
    ],
  },
  'cola-amer': {
    hero: P(th('f/f7', 'Garcinia_Kola_Arbre_fruitier.jpg', 1920), 'Arbre de cola amer portant des fruits', 'Garcinia kola en fruits', 'Hiobson', 'CC BY-SA 4.0', 'Garcinia_Kola_Arbre_fruitier.jpg'),
    gallery: [
      P(th('1/1b', 'Garcinia_Kola_Fruits_m%C3%BBrs.jpg', 1280), 'Fruits mûrs orangés de cola amer au sol', 'Fruits mûrs tombés au sol', 'Hiobson', 'CC BY-SA 4.0', 'Garcinia_Kola_Fruits_m%C3%BBrs.jpg'),
      P(th('c/c4', 'Petits_colas_expos%C3%A9s_au_march%C3%A9_Dantokpa_B%C3%A9nin.jpg', 1280), 'Graines de cola amer exposées au marché Dantokpa', '« Petits colas » au marché Dantokpa, Cotonou', 'Adoscam', 'CC BY-SA 4.0', 'Petits_colas_expos%C3%A9s_au_march%C3%A9_Dantokpa_B%C3%A9nin.jpg'),
      P(th('d/d2', 'Garcinia_Kola_Feuilles.jpg', 1280), 'Feuilles luisantes de cola amer', 'Feuilles coriaces et luisantes', 'Hiobson', 'CC BY-SA 4.0', 'Garcinia_Kola_Feuilles.jpg'),
    ],
  },
  'pecher-africain': {
    hero: P(th('0/00', 'Fleur_de_Sarcocephalus_latiflius_%28For%C3%AAt_Class%C3%A9e_des_Trois_Rivi%C3%A8res%29.jpg', 1920), 'Inflorescence en boule du pêcher africain parmi les feuilles', 'Fleur en boule, forêt classée des Trois Rivières, Bénin', 'Abdoul-Azize Boukary', 'CC BY-SA 4.0', 'Fleur_de_Sarcocephalus_latiflius_%28For%C3%AAt_Class%C3%A9e_des_Trois_Rivi%C3%A8res%29.jpg'),
    gallery: [
      P(th('3/3f', 'Nauclea_latifolia_de_la_for%C3%AAt_d%27Alibi_01.jpg', 1280), 'Buisson de pêcher africain en lisière de forêt', 'Port buissonnant, forêt d’Alibi', 'Damnan09', 'CC BY-SA 4.0', 'Nauclea_latifolia_de_la_for%C3%AAt_d%27Alibi_01.jpg'),
      P(th('b/bc', 'Fruit_du_Nauclea_latifolia.jpg', 1280), 'Fruit rouge du pêcher africain sur l’arbuste', 'Fruit charnu, rouge à maturité', 'Akouete', 'CC BY-SA 4.0', 'Fruit_du_Nauclea_latifolia.jpg'),
      P(th('f/f0', 'B%C3%A9nin-Nauclea_latifolia_%281%29.jpg', 1280), 'Tronc et branches tortueuses d’un pêcher africain', 'Branches tortueuses, Bénin', 'Ji-Elle', 'CC BY-SA 4.0', 'B%C3%A9nin-Nauclea_latifolia_%281%29.jpg'),
    ],
  },
  'fagara': {
    hero: P(th('3/30', 'Zanthoxylum_zanthoxyloides_0001.jpg', 1920), 'Grappe de fruits rouges de fagara', 'Fruits du fagara', 'Atamari', 'CC BY-SA 3.0', 'Zanthoxylum_zanthoxyloides_0001.jpg'),
    gallery: [
      P(th('7/70', 'Zanthoxylum_zanthoxyloides_MS_2106.JPG', 1280), 'Écorce de fagara hérissée d’épines liégeuses', 'Tronc couvert d’épines liégeuses', 'Marco Schmidt', 'CC BY-SA 2.5', 'Zanthoxylum_zanthoxyloides_MS_2106.JPG'),
      P(th('d/dc', 'Des_pieds_de_Zanthoxylum_zanthoxyloides_observ%C3%A9s_dans_la_for%C3%AAt_de_Drabo_dans_la_commune_d%27Abomey-Calavi_%28B%C3%A9nin%29.jpg', 1280), 'Pieds de fagara en sous-bois', 'Forêt de Drabo, Abomey-Calavi, Bénin', 'Trinité GMT', 'CC BY-SA 4.0', 'Des_pieds_de_Zanthoxylum_zanthoxyloides_observ%C3%A9s_dans_la_for%C3%AAt_de_Drabo_dans_la_commune_d%27Abomey-Calavi_%28B%C3%A9nin%29.jpg'),
      P(th('d/d5', 'Spice-bark_on_sale_at_the_Monday_Market_in_Kakuri%2C_Kaduna_01.jpg', 1280), 'Écorces de fagara vendues au marché', 'Écorces au marché de Kakuri, Kaduna', 'Kambai Akau', 'CC BY-SA 4.0', 'Spice-bark_on_sale_at_the_Monday_Market_in_Kakuri%2C_Kaduna_01.jpg'),
    ],
  },
  'prunier-noir': {
    hero: P(th('e/e5', 'Plan_rapproch%C3%A9_de_la_graine_vitex_doniana_dit_%22graine_bouchon%22_prise_au_Mus%C3%A9e_de_Vill%C3%A8le.JPG', 1920), 'Fruits noirs de Vitex doniana', 'Fruits, appelés « graines bouchons » à La Réunion', 'Ema974', 'CC BY-SA 3.0', 'Plan_rapproch%C3%A9_de_la_graine_vitex_doniana_dit_%22graine_bouchon%22_prise_au_Mus%C3%A9e_de_Vill%C3%A8le.JPG'),
    gallery: [
      P(th('d/d1', 'Vitex_doniana_1.jpg', 1280), 'Feuilles composées de prunier noir', 'Feuilles composées en main, Bénin', 'Kakpo Sunday Berlioz', 'CC BY-SA 4.0', 'Vitex_doniana_1.jpg'),
      P(th('b/bb', 'Arbuste_vitex_doniana.JPG', 1280), 'Arbuste de prunier noir', 'Port de l’arbuste', 'Ema974', 'CC BY-SA 3.0', 'Arbuste_vitex_doniana.JPG'),
      P(th('7/7d', 'Graines_bouchons.JPG', 1280), 'Noyaux de prunier noir posés au sol', 'Noyaux, Musée de Villèle, La Réunion', 'Ema974', 'CC BY-SA 3.0', 'Graines_bouchons.JPG'),
    ],
  },
  'detar': {
    hero: P(th('2/21', 'Detarium_microcarpum_MS5220.JPG', 1920), 'Rameau de détar aux feuilles composées sur fond de ciel', 'Feuillage du détar', 'Marco Schmidt', 'CC BY-SA 3.0', 'Detarium_microcarpum_MS5220.JPG'),
    gallery: [
      P(th('c/c5', 'Detarium_microcarpum_MS_1336.JPG', 1280), 'Fleurs blanches de détar', 'Floraison', 'Marco Schmidt', 'CC BY-SA 3.0', 'Detarium_microcarpum_MS_1336.JPG'),
      P(th('2/22', 'B%C3%A9nin-Detarium_microcarpum_%281%29.jpg', 1280), 'Tronc de détar dans une savane du Bénin', 'Détar en savane, Bénin', 'Ji-Elle', 'CC BY-SA 4.0', 'B%C3%A9nin-Detarium_microcarpum_%281%29.jpg'),
      P(th('2/24', 'B%C3%A9nin-Detarium_microcarpum_%2811%29.jpg', 1280), 'Détar dans une savane arborée du Bénin', 'Arbre résistant aux feux de brousse', 'Ji-Elle', 'CC BY-SA 4.0', 'B%C3%A9nin-Detarium_microcarpum_%2811%29.jpg'),
    ],
  },
  'annone': {
    hero: P(th('2/21', 'Annona_senegalensis.jpg', 1920), 'Rameau d’annone du Sénégal portant un fruit vert', 'Rameau et fruit', 'Kingmalik100', 'CC0', 'Annona_senegalensis.jpg'),
    gallery: [
      P(th('a/ad', 'Annona_senegalensis_subsp._senegalensis_1DS-II_1-7305.jpg', 1280), 'Fleur pendante d’annone du Sénégal', 'Fleur charnue', 'SAplants', 'CC BY-SA 4.0', 'Annona_senegalensis_subsp._senegalensis_1DS-II_1-7305.jpg'),
      P(th('e/ee', 'Annona_senegalensis_MS_1585.jpg', 1280), 'Fruit mûr d’annone du Sénégal ouvert dans une main', 'Fruit mûr à la pulpe parfumée', 'Marco Schmidt', 'CC BY-SA 3.0', 'Annona_senegalensis_MS_1585.jpg'),
      P(th('7/7d', 'Annona_senegalensis_Bild0878.jpg', 1280), 'Fruit orangé d’annone du Sénégal sur la branche', 'Fruit à maturité', 'Marco Schmidt', 'CC BY-SA 2.5', 'Annona_senegalensis_Bild0878.jpg'),
    ],
  },
  'kigelia': {
    hero: P(th('2/2f', 'FileKigelia_africana_2894.jpg', 1920), 'Fruits en forme de saucisse pendant d’un kigelia', 'Fruits suspendus à de longs pédoncules', 'Vengolis', 'CC BY-SA 4.0', 'FileKigelia_africana_2894.jpg'),
    gallery: [
      P(th('2/25', 'Flower_of_sausage_tree_%28Kigelia_pinnata%29.jpg', 1280), 'Fleur rouge sombre de kigelia', 'Fleur nocturne, visitée par les chauves-souris', 'কুমুদ ঘোষ', 'CC BY 4.0', 'Flower_of_sausage_tree_%28Kigelia_pinnata%29.jpg'),
      P(th('e/e9', 'Sausage_Tree_%28Kigelia_africana%29_in_South_Luangwa_National_Park.jpg', 1280), 'Kigelia chargé de fruits dans le parc national de South Luangwa', 'South Luangwa, Zambie', 'Thomas Fuhrmann', 'CC BY-SA 4.0', 'Sausage_Tree_%28Kigelia_africana%29_in_South_Luangwa_National_Park.jpg'),
      P(th('b/b5', '202306_fruit_pakoba.jpg', 1280), 'Fruits de kigelia posés au sol', 'Fruits pouvant dépasser 60 cm', 'Shi Annan', 'CC BY-SA 4.0', '202306_fruit_pakoba.jpg'),
    ],
  },
  'armoise-africaine': {
    hero: P(th('a/ab', 'Artemisia_afra_-_Wildeals_-_medicinal_plants_of_Cape_Town_2.jpg', 1920), 'Buisson d’armoise africaine au feuillage argenté', 'Armoise africaine, Cap', 'Abu Shawka', 'CC0', 'Artemisia_afra_-_Wildeals_-_medicinal_plants_of_Cape_Town_2.jpg'),
    gallery: [
      P(th('6/69', 'Artemisia_afra_1DS-II_3-0377-01.jpg', 1280), 'Inflorescences jaunâtres d’armoise africaine', 'Capitules floraux', 'SAplants', 'CC BY-SA 4.0', 'Artemisia_afra_1DS-II_3-0377-01.jpg'),
      P(th('9/95', 'Artemisia_afra%2C_loof%2C_Spitskop%2C_a.jpg', 1280), 'Feuilles finement découpées d’armoise africaine', 'Feuillage plumeux et aromatique', 'JMK', 'CC BY-SA 4.0', 'Artemisia_afra%2C_loof%2C_Spitskop%2C_a.jpg'),
      P(th('3/35', 'Artemisia_afra_1c.JPG', 1280), 'Pied d’armoise africaine cultivé', 'Pied cultivé au jardin', 'Consultaplantas', 'CC BY-SA 4.0', 'Artemisia_afra_1c.JPG'),
    ],
  },
  'encens': {
    hero: P(th('f/ff', 'Boswellia_sacra_kz03.jpg', 1920), 'Arbre à encens tortueux dans un paysage aride', 'Boswellia sacra, Dhofar', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Boswellia_sacra_kz03.jpg'),
    gallery: [
      P(th('1/15', '584-fiori_di_incenso.JPG', 1280), 'Fleurs blanches à cœur rouge de l’arbre à encens', 'Fleurs de Boswellia sacra', 'Mauro Raffaelli', 'CC BY-SA 3.0', '584-fiori_di_incenso.JPG'),
      P(th('2/22', 'Papery_bark_of_Boswellia_Sacra.jpg', 1280), 'Écorce papyracée d’un arbre à encens', 'Écorce qui s’exfolie en fines feuilles', 'Mileli', 'CC BY-SA 3.0', 'Papery_bark_of_Boswellia_Sacra.jpg'),
      P(th('c/c6', 'Frankincense_Weihrauch_im_Gef%C3%A4%C3%9F.jpg', 1280), 'Larmes d’oliban dans une coupelle', 'Larmes de résine (oliban)', 'Lupus in Saxonia', 'CC BY-SA 4.0', 'Frankincense_Weihrauch_im_Gef%C3%A4%C3%9F.jpg'),
    ],
  },
  'kosso': {
    hero: P(th('c/c5', 'Kosso-2.jpg', 1920), 'Grand kosso dans un paysage de montagne', 'Kosso des hauts plateaux', 'David Castor', 'CC0', 'Kosso-2.jpg'),
    gallery: [
      P(th('d/db', 'Hagenia_mtkenya_07.jpg', 1280), 'Grappes de fleurs roses de kosso', 'Inflorescences, mont Kenya', 'Dwergenpaartje', 'CC BY-SA 4.0', 'Hagenia_mtkenya_07.jpg'),
      P(th('1/11', 'Hagenia_abyssinica_03.jpg', 1280), 'Feuilles composées de kosso', 'Feuilles pennées', 'Krzysztof Golik', 'CC BY-SA 4.0', 'Hagenia_abyssinica_03.jpg'),
      P(th('3/37', 'Hagenia_mtkenya_04.jpg', 1280), 'Écorce rougeâtre et fibreuse du kosso', 'Écorce qui se détache en lanières', 'Dwergenpaartje', 'CC BY-SA 4.0', 'Hagenia_mtkenya_04.jpg'),
    ],
  },
  'miswak': {
    hero: P(th('7/7d', 'Salvadora_persica_kz10.jpg', 1920), 'Buissons de Salvadora persica au pied d’une montagne aride', 'Arbuste à miswak en milieu aride', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Salvadora_persica_kz10.jpg'),
    gallery: [
      P(th('d/d9', 'Salvadora_persica_L._%2850880298878%29.jpg', 1280), 'Rameaux de Salvadora persica en fleurs', 'Petites fleurs verdâtres', 'Dinesh Valke', 'CC BY-SA 2.0', 'Salvadora_persica_L._%2850880298878%29.jpg'),
      P(th('4/47', 'Salvadora_persica_L._%2852535615975%29.jpg', 1280), 'Feuillage dense de Salvadora persica', 'Feuilles charnues', 'Dinesh Valke', 'CC BY-SA 2.0', 'Salvadora_persica_L._%2852535615975%29.jpg'),
      P(th('f/f2', 'Salvadora_persica-Brandberg_%281%29.jpg', 1280), 'Salvadora persica dans le massif du Brandberg', 'Brandberg, Namibie', 'Ji-Elle', 'CC BY-SA 4.0', 'Salvadora_persica-Brandberg_%281%29.jpg'),
    ],
  },
  'marula': {
    hero: P(th('0/0d', 'Mosetlha%2C_Madikwe_Game_Reserve%2C_South_Africa_%2848012205556%29.jpg', 1920), 'Marula se découpant sur un ciel de coucher de soleil', 'Marula, réserve de Madikwe, Afrique du Sud', 'flowcomm', 'CC BY 2.0', 'Mosetlha%2C_Madikwe_Game_Reserve%2C_South_Africa_%2848012205556%29.jpg'),
    gallery: [
      P(th('5/52', 'Marula_%28Sclerocarya_birrea%29_fruits_and_leaves_%2816322635538%29.jpg', 1280), 'Fruits verts et feuilles de marula', 'Fruits et feuilles', 'Bernard Dupont', 'CC BY-SA 2.0', 'Marula_%28Sclerocarya_birrea%29_fruits_and_leaves_%2816322635538%29.jpg'),
      P(th('7/76', 'Collecting_or_harvesting_of_Marula_seeds_%28Sclerocarya_birrea%29.jpg', 1280), 'Fruits de marula ramassés au sol avec un sac', 'Collecte des fruits tombés', 'Martin Hipangwa', 'CC BY-SA 4.0', 'Collecting_or_harvesting_of_Marula_seeds_%28Sclerocarya_birrea%29.jpg'),
      P(th('c/cd', 'Elephant%2C_Kruger_Park.jpg', 1280), 'Éléphant près d’un marula dans le parc Kruger', 'La faune se nourrit de ses fruits', 'ilikebutterflies', 'CC BY-SA 4.0', 'Elephant%2C_Kruger_Park.jpg'),
    ],
  },
  'buchu': {
    hero: P(th('3/33', 'Agathosma_betulina_MargrietB_2.jpg', 1920), 'Rameaux de buchu en fleurs', 'Buchu en fleurs, Cap occidental', 'Margriet B.', 'CC BY-SA 4.0', 'Agathosma_betulina_MargrietB_2.jpg'),
    gallery: [
      P(th('1/1c', 'Agathosma_betulina_MargrietB_5.jpg', 1280), 'Fleur rose pâle de buchu en gros plan', 'Fleur étoilée', 'Margriet B.', 'CC BY-SA 4.0', 'Agathosma_betulina_MargrietB_5.jpg'),
      P(th('8/80', 'Agathosma_betulina_MargrietB_3.jpg', 1280), 'Buisson de buchu fleuri', 'Port de l’arbuste', 'Margriet B.', 'CC BY-SA 4.0', 'Agathosma_betulina_MargrietB_3.jpg'),
      P(th('8/82', 'Agathosma_betulina_MargrietB_4.jpg', 1280), 'Floraison abondante du buchu', 'Rameaux fleuris', 'Margriet B.', 'CC BY-SA 4.0', 'Agathosma_betulina_MargrietB_4.jpg'),
    ],
  },
  'honeybush': {
    hero: P(th('1/16', 'Cyclopia_genistoides_1DS-II_3-5431.jpg', 1920), 'Fleurs jaunes de Cyclopia genistoides', 'Cyclopia genistoides, l’une des espèces de honeybush', 'SAplants', 'CC BY-SA 4.0', 'Cyclopia_genistoides_1DS-II_3-5431.jpg'),
    gallery: [
      P(th('3/32', 'Cyclopia_bowieana_15732544.jpg', 1280), 'Cyclopia bowieana fleuri dans le fynbos', 'Cyclopia bowieana dans le fynbos', 'jillblignaut', 'CC BY-SA 4.0', 'Cyclopia_bowieana_15732544.jpg'),
      P(th('0/0e', 'Cyclopia_alpina_15287074.jpg', 1280), 'Cyclopia alpina sur une pente de montagne', 'Cyclopia alpina, montagnes du Cap', 'Nick Helme', 'CC BY-SA 4.0', 'Cyclopia_alpina_15287074.jpg'),
      P(th('0/0a', 'Cyclopia_burtonii_12252716.jpg', 1280), 'Rameau fleuri de Cyclopia burtonii', 'Cyclopia burtonii', 'Di Turner', 'CC0', 'Cyclopia_burtonii_12252716.jpg'),
    ],
  },
  'sutherlandia': {
    hero: P(th('7/76', 'Cancer_Bush_%28Lessertia_frutescens%29_%2832856078085%29.jpg', 1920), 'Fleurs rouges et gousses de sutherlandia', 'Fleurs rouge vif', 'Bernard Dupont', 'CC BY-SA 2.0', 'Cancer_Bush_%28Lessertia_frutescens%29_%2832856078085%29.jpg'),
    gallery: [
      P(th('8/8d', 'Sutherlandia_frutescens-IMG_9481.jpg', 1280), 'Gousses gonflées comme des vessies de sutherlandia', 'Gousses vésiculeuses', 'C T Johansson', 'CC BY 3.0', 'Sutherlandia_frutescens-IMG_9481.jpg'),
      P(th('f/fe', '2018-08-05_Sutherlandia_frutescens.jpg', 1280), 'Grappe de fleurs rouges de sutherlandia', 'Floraison', 'Andrawaag', 'CC BY-SA 4.0', '2018-08-05_Sutherlandia_frutescens.jpg'),
      P(th('e/e1', 'Cancer_Bush_%28Lessertia_frutescens%29_%2832732229511%29.jpg', 1280), 'Buisson de sutherlandia au feuillage argenté', 'Port de l’arbuste', 'Bernard Dupont', 'CC BY-SA 2.0', 'Cancer_Bush_%28Lessertia_frutescens%29_%2832732229511%29.jpg'),
    ],
  },
  'pomme-de-terre-africaine': {
    hero: P(th('e/e2', 'Hypoxis_hemerocallidea_1DS-II_1-0336.jpg', 1920), 'Hypoxis en fleurs sur un sol rouge', 'Fleurs jaunes en étoile', 'SAplants', 'CC BY-SA 4.0', 'Hypoxis_hemerocallidea_1DS-II_1-0336.jpg'),
    gallery: [
      P(th('8/88', 'Hypoxis_hemerocallidea_in_INBG_Glasnevin_Dublin_03.jpg', 1280), 'Fleur jaune d’Hypoxis hemerocallidea', 'Fleur en gros plan', 'Salix', 'CC BY-SA 4.0', 'Hypoxis_hemerocallidea_in_INBG_Glasnevin_Dublin_03.jpg'),
      P(th('7/70', 'Hypoxis_hemerocallidea_-_Huntington_Botanical_Gardens_-_San_Marino%2C_CA_-_DSC01345.jpg', 1280), 'Touffe d’Hypoxis aux feuilles arquées', 'Feuilles disposées en éventail', 'Daderot', 'CC0', 'Hypoxis_hemerocallidea_-_Huntington_Botanical_Gardens_-_San_Marino%2C_CA_-_DSC01345.jpg'),
      P(th('d/dc', 'Hypoxis_hemerocallidea_kz03.jpg', 1280), 'Hampe florale d’Hypoxis', 'Hampe florale', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Hypoxis_hemerocallidea_kz03.jpg'),
    ],
  },
  'hoodia': {
    hero: P(th('9/9a', 'Hoodia_gordonii_1DS-II_2-3327.jpg', 1920), 'Fleurs couleur chair du hoodia parmi les tiges épineuses', 'Fleurs du hoodia', 'SAplants', 'CC BY-SA 4.0', 'Hoodia_gordonii_1DS-II_2-3327.jpg'),
    gallery: [
      P(th('0/0a', 'Hoodia_gordonii_2023-10-01_03.jpg', 1280), 'Tiges succulentes de hoodia', 'Tiges succulentes et épineuses', 'Agnieszka Kwiecień, Nova', 'CC BY-SA 4.0', 'Hoodia_gordonii_2023-10-01_03.jpg'),
      P(th('4/46', 'Hoodia_gordonii_1DS-II_2-3330.jpg', 1280), 'Cœur d’une fleur de hoodia', 'Cœur de la fleur', 'SAplants', 'CC BY-SA 4.0', 'Hoodia_gordonii_1DS-II_2-3330.jpg'),
      P(th('5/5d', 'Hoodia_gordonii_Frucht_P1010402.JPG', 1280), 'Fruit en corne de hoodia', 'Fruit', 'Winfried Bruenken (Amrum)', 'CC BY-SA 2.5', 'Hoodia_gordonii_Frucht_P1010402.JPG'),
    ],
  },
  'gingembre-sauvage': {
    hero: P(th('8/89', 'Siphonochilus_aethiopicus_2_%2811668821403%29.jpg', 1920), 'Fleur violette de gingembre sauvage africain', 'Fleur éphémère, Mozambique', 'Ton Rulkens', 'CC BY-SA 2.0', 'Siphonochilus_aethiopicus_2_%2811668821403%29.jpg'),
    gallery: [
      P(th('9/97', 'Siphonochilus_aethiopicus_%289710468874%29.jpg', 1280), 'Fleur rose de Siphonochilus aethiopicus au ras du sol', 'Floraison au sortir de la saison sèche', 'Ton Rulkens', 'CC BY-SA 2.0', 'Siphonochilus_aethiopicus_%289710468874%29.jpg'),
      P(th('2/2f', 'Kaempferia_aethiopica_MS_1121.jpg', 1280), 'Fleur de Siphonochilus aethiopicus', 'Fleur, sous le nom de Kaempferia aethiopica', 'Marco Schmidt', 'CC BY-SA 3.0', 'Kaempferia_aethiopica_MS_1121.jpg'),
      P(th('6/62', 'Siphonochilus_aethiopicus_1_%2811668847913%29.jpg', 1280), 'Plant de gingembre sauvage africain en fleur', 'Feuilles et fleur', 'Ton Rulkens', 'CC BY-SA 2.0', 'Siphonochilus_aethiopicus_1_%2811668847913%29.jpg'),
    ],
  },
  'warburgia': {
    hero: P(th('4/40', 'Warburgia_salutaris%2C_loof_en_blomme%2C_Manie_van_der_Schijff_BT%2C_c.jpg', 1920), 'Feuilles et boutons floraux de l’arbre à écorce poivrée', 'Feuillage et boutons floraux', 'JMK', 'CC BY-SA 3.0', 'Warburgia_salutaris%2C_loof_en_blomme%2C_Manie_van_der_Schijff_BT%2C_c.jpg'),
    gallery: [
      P(th('1/15', 'Warburgia_salutaris%2C_blomme%2C_Manie_van_der_Schijff_BT%2C_a.jpg', 1280), 'Fleurs verdâtres de Warburgia salutaris', 'Fleurs', 'JMK', 'CC BY-SA 3.0', 'Warburgia_salutaris%2C_blomme%2C_Manie_van_der_Schijff_BT%2C_a.jpg'),
      P(th('1/17', 'Warburgia_salutaris%2C_bas%2C_Manie_van_der_Schijff_BT%2C_a.jpg', 1280), 'Écorce de Warburgia salutaris', 'Écorce au goût poivré', 'JMK', 'CC BY-SA 3.0', 'Warburgia_salutaris%2C_bas%2C_Manie_van_der_Schijff_BT%2C_a.jpg'),
      P(th('8/89', 'Warburgia_salutaris%2C_takdeursnit%2C_Pretoria%2C_b.jpg', 1280), 'Coupe transversale d’une tige de Warburgia salutaris', 'Coupe de tige', 'JMK', 'CC BY-SA 4.0', 'Warburgia_salutaris%2C_takdeursnit%2C_Pretoria%2C_b.jpg'),
    ],
  },
  'leonotis': {
    hero: P(th('f/f5', 'Honey_Bee_and_Wild_Dagga_plant_02.jpg', 1920), 'Abeille butinant un verticille de fleurs orange d’oreille de lion', 'Fleurs en étages, visitées par les abeilles', 'Shane Storms', 'CC BY-SA 4.0', 'Honey_Bee_and_Wild_Dagga_plant_02.jpg'),
    gallery: [
      P(th('0/05', 'Leonotus_leonurus_1DS-II_1-2084.jpg', 1280), 'Fleurs tubulaires orange de Leonotis leonurus', 'Fleurs tubulaires', 'SAplants', 'CC BY-SA 4.0', 'Leonotus_leonurus_1DS-II_1-2084.jpg'),
      P(th('6/64', 'Leonotis_leonurus_4323.jpg', 1280), 'Tige d’oreille de lion portant plusieurs étages de fleurs', 'Inflorescences étagées', 'Buendia22', 'CC BY-SA 4.0', 'Leonotis_leonurus_4323.jpg'),
      P(th('2/28', 'Leonotus_leonurus_1DS-II_0156.jpg', 1280), 'Verticille floral d’oreille de lion en gros plan', 'Verticille en gros plan', 'SAplants', 'CC BY-SA 4.0', 'Leonotus_leonurus_1DS-II_0156.jpg'),
    ],
  },
  'the-de-fievre': {
    hero: P(th('b/b5', 'Lippia_javanica%2C_loof_en_bloeiwyses%2C_Elandsfontein%2C_b.jpg', 1920), 'Feuilles et inflorescences de Lippia javanica', 'Feuilles et fleurs du thé de fièvre', 'JMK', 'CC BY-SA 4.0', 'Lippia_javanica%2C_loof_en_bloeiwyses%2C_Elandsfontein%2C_b.jpg'),
    gallery: [
      P(th('5/5d', 'Lippia_javanica%2C_blomme%2C_Skeerpoort%2C_a.jpg', 1280), 'Fleurs blanches de Lippia javanica', 'Fleurs en têtes serrées', 'JMK', 'CC BY-SA 3.0', 'Lippia_javanica%2C_blomme%2C_Skeerpoort%2C_a.jpg'),
      P(th('e/ec', 'Lippia_javanica%2C_loof_en_bloeiwyses%2C_Elandsfontein%2C_a.jpg', 1280), 'Rameau fleuri de Lippia javanica', 'Rameau fleuri', 'JMK', 'CC BY-SA 4.0', 'Lippia_javanica%2C_loof_en_bloeiwyses%2C_Elandsfontein%2C_a.jpg'),
      P(og('9/95', 'Acraea_neobule_subsp_neobule%2C_Pietersburg%2C_Kellermann%2C_b.jpg'), 'Papillon Acraea neobule sur Lippia javanica', 'Un papillon butine ses fleurs', 'Leonie Kellermann', 'CC BY-SA 4.0', 'Acraea_neobule_subsp_neobule%2C_Pietersburg%2C_Kellermann%2C_b.jpg'),
    ],
  },
  'nigelle': {
    hero: P(th('f/f4', 'Atlas_roslin_pl_Czarnuszka_siewna_8025_7454.jpg', 1920), 'Champ de nigelle en fleurs', 'Culture de nigelle', 'Ludwik Polak', 'CC BY-SA 4.0', 'Atlas_roslin_pl_Czarnuszka_siewna_8025_7454.jpg'),
    gallery: [
      P(th('e/e0', 'Black_cumin_Flower.jpg', 1280), 'Fleur blanche et bleutée de nigelle', 'Fleur de nigelle', 'BARAKAT2011', 'CC BY-SA 3.0', 'Black_cumin_Flower.jpg'),
      P(th('f/f5', 'Nigella_Sativa_seed.jpg', 1280), 'Graines noires de nigelle', 'Graines noires anguleuses', 'Afifa Afrin', 'CC BY-SA 4.0', 'Nigella_Sativa_seed.jpg'),
      P(th('0/06', 'IMG_0503-Nigella_sativa.jpg', 1280), 'Plant de nigelle fleuri', 'Plante en fleurs', 'C T Johansson', 'CC BY 3.0', 'IMG_0503-Nigella_sativa.jpg'),
    ],
  },
  'fenugrec': {
    hero: P(th('4/46', 'Trigonella_foenum-graecum_kz06.jpg', 1920), 'Plant de fenugrec aux feuilles trifoliées et à la fleur pâle', 'Feuilles trifoliées et fleur', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Trigonella_foenum-graecum_kz06.jpg'),
    gallery: [
      P(th('d/dc', 'Fenugreek_%28Mehthi%29_%2849695827261%29.jpg', 1280), 'Graines ocre de fenugrec', 'Graines de fenugrec', 'Ajay Suresh', 'CC BY 2.0', 'Fenugreek_%28Mehthi%29_%2849695827261%29.jpg'),
      P(th('5/5c', 'Blankenburg%2C_Kloster_Michaelstein%2C_der_Klostergarten%2C_Bockshornklee.jpg', 1280), 'Culture de fenugrec en pleine terre', 'Plants de fenugrec', 'Dguendel', 'CC BY 4.0', 'Blankenburg%2C_Kloster_Michaelstein%2C_der_Klostergarten%2C_Bockshornklee.jpg'),
      P(th('d/da', 'Fenugreek_leafs.JPG', 1280), 'Bottes de feuilles fraîches de fenugrec', 'Feuilles fraîches, consommées comme légume', 'Malyadri', 'CC BY-SA 3.0', 'Fenugreek_leafs.JPG'),
    ],
  },
  'arganier': {
    hero: P(th('9/91', 'Argaaniapuu_Marokos_2.JPG', 1920), 'Arganier au houppier dense dans un paysage marocain', 'Arganier, Maroc', 'Epp', 'CC BY-SA 3.0', 'Argaaniapuu_Marokos_2.JPG'),
    gallery: [
      P(th('c/cf', '%22Argan%C3%B6l-Kooperativen_bieten_vielen_Frauen_einen_sicheren_Arbeitsplatz%22_09.jpg', 1280), 'Rameau d’arganier chargé de fruits', 'Fruits de l’arganier', 'Holger Uwe Schmitt', 'CC BY-SA 4.0', '%22Argan%C3%B6l-Kooperativen_bieten_vielen_Frauen_einen_sicheren_Arbeitsplatz%22_09.jpg'),
      P(th('3/31', '%22Argan%C3%B6l-Kooperativen_bieten_vielen_Frauen_einen_sicheren_Arbeitsplatz%22_02.jpg', 1280), 'Mains concassant des noix d’argan à la pierre', 'Concassage des noix en coopérative', 'Holger Uwe Schmitt', 'CC BY-SA 4.0', '%22Argan%C3%B6l-Kooperativen_bieten_vielen_Frauen_einen_sicheren_Arbeitsplatz%22_02.jpg'),
      P(th('3/3e', 'Argaaniapuud_Marokos.JPG', 1280), 'Vallée couverte d’arganiers', 'Arganeraie, sud-ouest du Maroc', 'Epp', 'CC BY-SA 3.0', 'Argaaniapuud_Marokos.JPG'),
    ],
  },
  'henne': {
    hero: P(th('d/dc', 'Lawsonia_inermis_L._%2851323883201%29.jpg', 1920), 'Rameau de henné portant des grappes de petites fleurs blanches', 'Floraison du henné', 'Dinesh Valke', 'CC BY-SA 2.0', 'Lawsonia_inermis_L._%2851323883201%29.jpg'),
    gallery: [
      P(th('d/d1', 'Lawsonia_inermis_L._%2851324600149%29.jpg', 1280), 'Feuillage et fleurs de henné', 'Feuilles dont on tire la poudre', 'Dinesh Valke', 'CC BY-SA 2.0', 'Lawsonia_inermis_L._%2851324600149%29.jpg'),
      P(th('3/33', 'Henna_tradition_in_Saudi_was_practiced_by_the_elderlies%2C_and_picked_up_by_girls_one_generation_after_the_other.jpg', 1280), 'Application de motifs au henné sur une main', 'Motifs de fête appliqués à la main', 'Thinktech86', 'CC BY-SA 4.0', 'Henna_tradition_in_Saudi_was_practiced_by_the_elderlies%2C_and_picked_up_by_girls_one_generation_after_the_other.jpg'),
      P(th('d/d2', 'Lawsonia_inermis%2C_Boria%2C_Kushtia.jpg', 1280), 'Pied de henné fleuri', 'Arbuste cultivé près des habitations, Bangladesh', 'ইমন', 'CC BY 4.0', 'Lawsonia_inermis%2C_Boria%2C_Kushtia.jpg'),
    ],
  },
  'armoise-blanche': {
    hero: P(th('7/7e', 'Artemisia_herba-alba_1.jpg', 1920), 'Touffes d’armoise blanche dans une steppe', 'Armoise blanche des steppes', 'Ghislain118', 'CC BY-SA 3.0', 'Artemisia_herba-alba_1.jpg'),
    gallery: [
      P(th('b/b7', 'Artemisia_herba-alba_tunisia.JPG', 1280), 'Armoise blanche sur un sol caillouteux en Tunisie', 'Steppe tunisienne', 'Yassine Mrabet', 'CC BY 3.0', 'Artemisia_herba-alba_tunisia.JPG'),
      P(og('9/92', 'Artemisa_herba_alba_floratrek2013.jpg'), 'Touffe d’armoise blanche entre les rochers', 'Touffe entre les rochers', 'Floratrek', 'CC BY-SA 3.0', 'Artemisa_herba_alba_floratrek2013.jpg'),
      P(og('0/05', 'Artemishole.jpg'), 'Rameau séché d’armoise blanche sur fond clair', 'Rameau séché', 'Yassine Mrabet', 'CC BY-SA 3.0', 'Artemishole.jpg'),
    ],
  },
  'sene': {
    hero: P(th('7/7f', 'Senna_alexandrina_01006.jpg', 1920), 'Rameau de séné d’Alexandrie avec fleurs jaunes et gousses', 'Fleurs et gousses du séné', 'Vengolis', 'CC BY-SA 4.0', 'Senna_alexandrina_01006.jpg'),
    gallery: [
      P(th('4/44', 'Senna_alexandrina_Mill._%2844909327464%29.jpg', 1280), 'Gousses aplaties de séné d’Alexandrie', 'Gousses, riches en sennosides', 'Dinesh Valke', 'CC BY-SA 2.0', 'Senna_alexandrina_Mill._%2844909327464%29.jpg'),
      P(th('4/47', 'Senna_alexandrina_Mill._%2844909324404%29.jpg', 1280), 'Arbuste de séné d’Alexandrie', 'Port de l’arbuste', 'Dinesh Valke', 'CC BY-SA 2.0', 'Senna_alexandrina_Mill._%2844909324404%29.jpg'),
      P(th('b/b7', '%282022%29_-_Senna_alexandrina_-_Medicinal_plant.jpg', 1280), 'Folioles séchées de séné', 'Folioles séchées', 'LeonaardoG', 'CC BY-SA 4.0', '%282022%29_-_Senna_alexandrina_-_Medicinal_plant.jpg'),
    ],
  },
  'jujubier': {
    hero: P(th('d/d0', 'Ziziphus_spina-christi_kz01.jpg', 1920), 'Jujubiers épine-du-Christ en milieu aride', 'Jujubiers en milieu aride', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Ziziphus_spina-christi_kz01.jpg'),
    gallery: [
      P(th('2/23', 'Ziziphus_spina-christi_kz05.jpg', 1280), 'Fruits jaunes et feuilles luisantes de jujubier', 'Fruits nabq', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Ziziphus_spina-christi_kz05.jpg'),
      P(th('5/5a', 'Ziziphus_spina-christi_kz07.jpg', 1280), 'Tronc noueux et racines d’un vieux jujubier', 'Tronc noueux d’un vieil arbre', 'Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Ziziphus_spina-christi_kz07.jpg'),
      P(th('e/e5', 'Ziziphus_Jujuba_Fruit_at_Barkin_Dogo_Market%2C_Kaduna_North_01.jpg', 1280), 'Fruits de jujubier vendus au marché', 'Fruits au marché de Barkin Dogo, Kaduna', 'Samsule2', 'CC BY-SA 4.0', 'Ziziphus_Jujuba_Fruit_at_Barkin_Dogo_Market%2C_Kaduna_North_01.jpg'),
    ],
  },
  'palmier-doum': {
    hero: P(th('7/7e', 'Doum_palm_trees_and_red_mountain_in_Niger.jpg', 1920), 'Palmiers doum ramifiés devant une falaise rouge au Niger', 'Palmiers doum, Niger', 'ABB-NE', 'CC BY-SA 4.0', 'Doum_palm_trees_and_red_mountain_in_Niger.jpg'),
    gallery: [
      P(th('c/ca', 'B%C3%A9nin-Hyphaene_thebaica.jpg', 1280), 'Palmier doum ramifié dans un paysage du Bénin', 'Tronc ramifié, Bénin', 'Ji-Elle', 'CC BY-SA 4.0', 'B%C3%A9nin-Hyphaene_thebaica.jpg'),
      P(th('b/ba', 'Gorubas_%28sour_date%29_at_Bakin_Dogo_Market%2C_Kaduna_North.jpg', 1280), 'Fruits de palmier doum au marché', 'Goruba au marché de Kaduna', 'Samsule2', 'CC BY-SA 4.0', 'Gorubas_%28sour_date%29_at_Bakin_Dogo_Market%2C_Kaduna_North.jpg'),
      P(th('a/a1', 'Hyphaene_thebaica-3-bsi-yercaud-salem-India.jpg', 1280), 'Fruit de palmier doum et ses fibres', 'Fruit et pulpe fibreuse', 'Yercaud-elango', 'CC BY-SA 4.0', 'Hyphaene_thebaica-3-bsi-yercaud-salem-India.jpg'),
    ],
  },
  'pervenche-de-madagascar': {
    hero: P(th('9/94', 'Red_Catharanthus_roseus_DSC_4537.jpg', 1920), 'Fleurs roses à œil rouge de la pervenche de Madagascar', 'Fleurs de pervenche de Madagascar', 'Ranjithsiji', 'CC BY-SA 4.0', 'Red_Catharanthus_roseus_DSC_4537.jpg'),
    gallery: [
      P(th('4/4b', 'Madagascar_Periwinkle_%CC%A010.jpg', 1280), 'Fleur blanche à cœur rouge de pervenche de Madagascar', 'Variété à fleurs blanches', 'Bright Kwame Ayisi', 'CC BY-SA 4.0', 'Madagascar_Periwinkle_%CC%A010.jpg'),
      P(th('9/9d', 'Catharanthus_roseus%2C_Imehejek%2C_Sud%C3%A1n_del_Sur%2C_2024-01-21%2C_DD_01.jpg', 1280), 'Touffe fleurie de pervenche de Madagascar devant une clôture de bois', 'Plante naturalisée, Soudan du Sud', 'Diego Delso', 'CC BY-SA 4.0', 'Catharanthus_roseus%2C_Imehejek%2C_Sud%C3%A1n_del_Sur%2C_2024-01-21%2C_DD_01.jpg'),
      P(th('c/cb', '202505_%E5%A4%9C%E9%96%93%E7%9A%84%E6%B4%8B%E7%B4%85%E8%89%B2%E9%95%B7%E6%98%A5%E8%8A%B1%28%E6%97%A5%E6%97%A5%E6%98%A5%29%E8%8A%B1%E6%9C%B5%E7%89%B9%E5%AF%AB.jpg', 1280), 'Fleur magenta de pervenche de Madagascar en gros plan', 'Fleur en gros plan', 'Junyu-K', 'CC BY-SA 4.0', '202505_%E5%A4%9C%E9%96%93%E7%9A%84%E6%B4%8B%E7%B4%85%E8%89%B2%E9%95%B7%E6%98%A5%E8%8A%B1%28%E6%97%A5%E6%97%A5%E6%98%A5%29%E8%8A%B1%E6%9C%B5%E7%89%B9%E5%AF%AB.jpg'),
    ],
  },
  'centella': {
    hero: P(th('1/1a', 'Centella_asiatica_04.jpg', 1920), 'Tapis de feuilles rondes de centella', 'Feuilles en éventail de la centella', 'Md. Siddiq Hasan', 'CC BY-SA 4.0', 'Centella_asiatica_04.jpg'),
    gallery: [
      P(th('c/c5', 'Centella_asiatica_leaf.JPG_-_Photo_by_V_C_Balakrishnan.jpg', 1280), 'Feuille de centella isolée sur fond sombre', 'Feuille au long pétiole', 'V C Balakrishnan', 'CC BY-SA 4.0', 'Centella_asiatica_leaf.JPG_-_Photo_by_V_C_Balakrishnan.jpg'),
      P(th('f/fc', 'Centella_asiatica05.jpg', 1280), 'Plant de centella en pot', 'Jeune plant', 'Sangeetha N Shet', 'CC BY-SA 4.0', 'Centella_asiatica05.jpg'),
      P(th('9/9e', '8908Herbs_of_the_Philippines_12.jpg', 1280), 'Feuillage de centella en culture', 'Feuillage en culture', 'Judgefloro', 'CC0', '8908Herbs_of_the_Philippines_12.jpg'),
    ],
  },
  'harongana': {
    hero: P(th('0/01', 'Harungana_madagascariensis_1DS-II_1-7682.jpg', 1920), 'Inflorescences crème et feuilles d’harongana', 'Inflorescences de l’harongana', 'SAplants', 'CC BY-SA 4.0', 'Harungana_madagascariensis_1DS-II_1-7682.jpg'),
    gallery: [
      P(th('7/7f', 'Harungana_madagascariensis_1DS-II_1-7684.jpg', 1280), 'Bourgeon terminal et jeunes feuilles orangées d’harongana', 'Jeunes pousses couvertes de poils orangés', 'SAplants', 'CC BY-SA 4.0', 'Harungana_madagascariensis_1DS-II_1-7684.jpg'),
      P(th('3/38', 'Harungana_madagascariensis_1DS-II_1-7685.jpg', 1280), 'Grappes de petits fruits d’harongana', 'Grappes de fruits', 'SAplants', 'CC BY-SA 4.0', 'Harungana_madagascariensis_1DS-II_1-7685.jpg'),
      P(th('6/67', 'Jeune_plante_d%27Harungana_madagascariensis.jpg', 1280), 'Jeune plant d’harongana', 'Jeune arbre pionnier', 'Hermy71', 'CC BY-SA 4.0', 'Jeune_plante_d%27Harungana_madagascariensis.jpg'),
    ],
  },
};

export const pics = (slug: string): PicSet =>
  PICS[slug] ?? { hero: { src: '', alt: '', caption: '' }, gallery: [] };
