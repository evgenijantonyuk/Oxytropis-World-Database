const BASE_URL = import.meta.env.BASE_URL || '/';

export const BOOK_FILES_MAP = [
    {
        match: /Turczaninowia/i,
        url: 'https://cyberleninka.ru/article/n/zametka-ob-oxytropis-setifera-kom/viewer',
        citation: 'Статья Е. В. Антонюк «Заметка об Oxytropis setifera Kom.» опубликована в ботаническом журнале Turczaninowia (2001, т. 4, вып. 3, с. 35–37).',
    },
    {
        match: /флора сибири/i,
        url: 'http://nskhuman.ru/shipunov/biblbook.php?nbook=12952',
        citation: 'Положий А. В. Oxytropis DC. — Остролодочник // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 74–151.',
    },
    {
        match: /флора западной сибири|крылов/i,
        url: 'assets/books/Kryl.Oxytropis.pdf',
        citation: 'Крылов П. Н. Флора Западной Сибири. Вып. 7. — Томск: Изд-во Том. ун-та, 1933. — С. 1449–1818.',
    },
    {
        match: /флора ссср|васильченко/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 1–229.',
    },
    {
        match: /species generis oxytropis|bunge.*1874/i,
        url: 'https://www.biodiversitylibrary.org/item/177686#page/11/mode/1up',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l’Académie Impériale des Sciences de St.-Pétersbourg. Sér. 7. — 1874. — T. 22, № 1.',
    },
    {
        match: /astragalogia|candolle.*1802/i,
        url: 'https://www.biodiversitylibrary.org/item/10144#page/2/mode/1up',
        citation: 'Candolle A. P. de. Astragalogia, nempe Astragali, Biserrulae et Oxytropidis... — Parisiis, 1802.',
    },
    {
        match: /gbif.*574850155|flora of china.*oxytropis qinghaiensis/i,
        url: 'https://www.gbif.org/occurrence/search?taxonKey=6TGWH&view=gallery&entity=o_574850155',
        citation: 'GBIF.org — Oxytropis qinghaiensis Y.H.Wu (occurrence 574850155)',
    },
    {
        match: /flora of china.*oxytropis melanocalyx/i,
        url: 'http://www.isenlin.cn/sf_8D197A218A274A8CAD9648AB69EE9BCD_209_A952252C215.html',
        citation: 'Wu, Y. H. & Zhu, X. Y. (2010). Oxytropis melanocalyx Bunge. In: Flora of China, Vol. 10 (Fabaceae), p. 479.',
    },
    {
        match: /info flora.*oxytropis halleri|flora europaea.*oxytropis halleri/i,
        url: 'https://www.infoflora.ch/de/flora/oxytropis-halleri.html',
        citation: 'Tutin, T. G. et al. (1968). Oxytropis halleri Bunge ex W.D.J.Koch. In: Flora Europaea, Vol. 2, p. 125 / Info Flora.',
    },
    {
        match: /plantarium.*oxytropis longirostra|флора ссср.*oxytropis longirostra/i,
        url: 'https://www.plantarium.ru/lang/en/page/view/item/26396.html',
        citation: 'Шишкин Б. К. (ред.). Флора СССР. Т. 13. М.–Л.: Изд-во АН СССР, 1948. С. 56 / Plantarium: Oxytropis longirostra DC.',
    },
    {
        match: /info flora.*oxytropis helvetica|flora europaea.*oxytropis helvetica/i,
        url: 'https://www.infoflora.ch/fr/flore/oxytropis-helvetica.html',
        citation: 'Flora Helvetica (2018) / Info Flora: Oxytropis helvetica Scheele.',
    },
    {
        match: /world flora online.*oxytropis neglecta|flora europaea.*oxytropis neglecta/i,
        url: 'https://www.worldfloraonline.org/taxon/wfo-0000186584',
        citation: 'Tutin, T. G. et al. (1968). Oxytropis neglecta J.Gay ex Ten. In: Flora Europaea, Vol. 2 / World Flora Online.',
    },
    {
        match: /plantarium.*oxytropis revoluta/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+revoluta',
        citation: 'Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis revoluta Ledeb.',
    },
    {
        match: /plantarium.*oxytropis lazica/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis lazica Boiss.',
    },
    {
        match: /plantarium.*oxytropis erecta/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+erecta',
        citation: 'Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4 / отв. ред. С. С. Харкевич. — Л.: Наука, 1989. — С. 258 / Плантариум: Oxytropis erecta Kom.',
    },
    {
        match: /floranorthamerica.*oxytropis scammaniana|plantarium.*oxytropis scammaniana/i,
        url: 'https://www.gbif.org/taxon/4BMHX',
        citation: 'Hultén E. New species of Astragalus and Oxytropis from Alaska and Yukon // Arkiv för Botanik. 1947. Vol. 33B, № 1. P. 4 / Flora of North America North of Mexico. Vol. 11. — New York; Oxford: Oxford University Press, 2023.',
    },
    {
        match: /floranorthamerica.*oxytropis parryi|inaturalist.*oxytropis parryi/i,
        url: 'https://floranorthamerica.org/Oxytropis_parryi',
        citation: 'Welsh S. L. Oxytropis parryi A. Gray // Flora of North America North of Mexico. Vol. 11: Magnoliophyta: Fabaceae, parts 1+2. — New York; Oxford: Oxford University Press, 2023.',
    },
    {
        match: /plantarium.*oxytropis knjazevii/i,
        url: 'https://plantarium.ru',
        citation: 'Васюков В. М. Oxytropis knjazevii — новое название для O. tatarica Knjaz. (Fabaceae) // Turczaninowia. 2014. Т. 17, № 1. С. 5–7; Князев М. С. Конспект рода Oxytropis (Fabaceae) Восточной Европы и Урала // Новости систематики высших растений. 2023. Т. 54. С. 85–125 / Плантариум: Oxytropis knjazevii Vasjukov.',
    },
    {
        match: /plantarium.*oxytropis hippolyti/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+hippolyti',
        citation: 'Федченко Б. А., Васильченко И. Т. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 66 / Плантариум: Oxytropis hippolyti Boriss.',
    },
    {
        match: /floranorthamerica.*oxytropis huddelsonii|inaturalist.*oxytropis huddelsonii/i,
        url: 'https://floranorthamerica.org/Oxytropis_huddelsonii',
        citation: 'Welsh S. L. Oxytropis huddelsonii A. E. Porsild // Flora of North America North of Mexico. Vol. 11: Magnoliophyta: Fabaceae, parts 1+2. — New York; Oxford: Oxford University Press, 2023.',
    },
    {
        match: /powo.*oxytropis fetida|gbif.*oxytropis fetida|inaturalist.*oxytropis fetida/i,
        url: 'https://kew.org',
        citation: 'Leins P., Merxmüller H. Oxytropis DC. // Flora Europaea. Vol. 2: Rosaceae to Umbelliferae. — Cambridge: Cambridge University Press, 1968. — P. 124–126 / Plants of the World Online (POWO): Oxytropis fetida (Vill.) DC.',
    },
    {
        match: /plantarium.*oxytropis czukotica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+czukotica',
        citation: 'Юрцев Б. А. Род Oxytropis DC. // Арктическая флора СССР. Вып. 9, ч. 2. — Л.: Наука, 1986. — С. 84–86; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / Плантариум: Oxytropis czukotica Jurtzev.',
    },
    {
        match: /plantarium.*oxytropis pseudoglandulosa/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+pseudoglandulosa',
        citation: 'Грубов В. И. Новые виды флоры Монголии // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1955. Т. 17. С. 18; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis, 2010 / Плантариум: Oxytropis pseudoglandulosa Gontsch. ex Grubov.',
    },
    {
        match: /plantarium.*oxytropis owerinii/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis owerinii Bunge.',
    },
    {
        match: /efloras.*oxytropis bicolor|powo.*oxytropis bicolor|inaturalist.*oxytropis bicolor/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511325-1',
        citation: 'Bunge A. Enumeratio Plantarum, quas in China Boreali collegit. — Petropoli, 1833. — P. 17; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis: Science Press & Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis bicolor Bunge.',
    },
    {
        match: /plantarium.*oxytropis teres/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+teres',
        citation: 'Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Положий А. В. Род Oxytropis DC. // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Плантариум: Oxytropis teres (Lam.) DC.',
    },
    {
        match: /plantarium.*oxytropis susumanica|inaturalist.*oxytropis susumanica/i,
        url: 'https://www.inaturalist.org/ru/taxa/968936-Oxytropis-susumanica',
        citation: 'Юрцев Б. А. Новые таксоны остролодочников (Oxytropis DC.) с Северо-Востока Азии // Новости систематики высших растений. 1968. Т. 5. С. 158; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / iNaturalist: Oxytropis susumanica Jurtzev.',
    },
    {
        match: /plantarium.*oxytropis kamtschatica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+kamtschatica',
        citation: 'Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / Плантариум: Oxytropis kamtschatica Hultén.',
    },
    {
        match: /powo.*oxytropis dinarica|europlusmed.*oxytropis dinarica|inaturalist.*oxytropis dinarica/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511431-1',
        citation: 'Wettstein R. Beitrag zur Flora Albaniens // Bibliotheca Botanica. 1892. Bd. 5, H. 26. S. 39; Leins P., Merxmüller H. Oxytropis DC. // Flora Europaea. Vol. 2. — Cambridge, 1968. — P. 125 / Plants of the World Online (POWO): Oxytropis dinarica (Murb.) Wettst.',
    },
    {
        match: /plantarium.*oxytropis komarovii/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+komarovii',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1960. Т. 20. С. 242; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / Плантариум: Oxytropis komarovii Vassilcz.',
    },
    {
        match: /efloras.*oxytropis kansuensis|powo.*oxytropis kansuensis|inaturalist.*oxytropis kansuensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511570-1',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l’Académie Impériale des Sciences de Saint Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 38; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis: Science Press & Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis kansuensis Bunge.',
    },
    {
        match: /plantarium.*oxytropis evenorum/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+evenorum',
        citation: 'Юрцев Б. А., Хохряков А. П. Новые виды растений с Северо-Востока Азии // Бюллетень Московского общества испытателей природы. Отд. биол. 1977. Т. 82, вып. 4. С. 136; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / Плантариум: Oxytropis evenorum Jurtzev & A. P. Khokhr..',
    },
    {
        match: /plantarium.*oxytropis leucotricha/i,
        url: 'https://plantarium.ru',
        citation: 'Положий А. В. Род Oxytropis DC. // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Плантариум: Oxytropis leucotricha Turcz.',
    },
    {
        match: /efloras.*oxytropis ochrocephala|powo.*oxytropis ochrocephala|inaturalist.*oxytropis ochrocephala/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511732-1',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l’Académie Impériale des Sciences de Saint Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 57; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis: Science Press & Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis ochrocephala Bunge.',
    },
    {
        match: /plantarium.*oxytropis spicata|inaturalist.*oxytropis spicata/i,
        url: 'https://plantarium.ru',
        citation: 'Федченко Б. А., Васильченко И. Т. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 63; Князев М. С. Конспект рода Oxytropis (Fabaceae) Восточной Европы и Урала // Новости систематики высших растений. 2023. Т. 54 / Плантариум: Oxytropis spicata (Pall.) O. Fedtsch. & B. Fedtsch..',
    },
    {
        match: /plantarium.*oxytropis falcata|efloras.*oxytropis falcata|powo.*oxytropis falcata/i,
        url: 'https://www.plantarium.ru/page/view/item/26319.html',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l’Académie Impériale des Sciences de Saint Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 113; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis: Science Press & Missouri Botanical Garden Press, 2010 / Плантариум: Oxytropis falcata Bunge.',
    },
    {
        match: /plantarium.*oxytropis ruthenica/i,
        url: 'https://www.plantarium.ru/page/view/item/26510.html',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1960. Т. 20. С. 236; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / Плантариум: Oxytropis ruthenica Vassilcz..',
    },
    {
        match: /plantarium.*oxytropis putoranica|byrranga.*oxytropis_putoranica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+putoranica',
        citation: 'Иванова М. М. Новый вид рода Oxytropis DC. с плато Путорана // Новости систематики высших растений. 1976. Т. 13. С. 207; Юрцев Б. А. Род Oxytropis DC. // Арктическая флора СССР. Вып. 9, ч. 2. — Л.: Наука, 1986; Положий А. В. Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Плантариум: Oxytropis putoranica M. M. Ivanova.',
    },
    {
        match: /plantarium.*oxytropis borissoviae|inaturalist.*oxytropis borissoviae/i,
        url: 'https://www.inaturalist.org/ru/taxa/1044763-Oxytropis-borissoviae',
        citation: 'Положий А. В. Новые виды остролодочников из Сибири // Систематические заметки по материалам Гербария им. П. Н. Крылова при Томском государственном университете. 1965. № 83. С. 9; Положий А. В. Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / iNaturalist: Oxytropis borissoviae Polozhij.',
    },
    {
        match: /plantarium.*oxytropis pumilio/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+pumilio',
        citation: 'Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989 / Плантариум: Oxytropis pumilio (Pall.) Ledeb..',
    },
    {
        match: /powo.*oxytropis foucaudii|europlusmed.*oxytropis foucaudii|inaturalist.*oxytropis foucaudii/i,
        url: 'https://www.inaturalist.org/taxa/966674-Oxytropis-foucaudii',
        citation: 'Gillot F.-X. Note sur quelques plantes nouvelles pour la flore de France // Bulletin de la Société Botanique de France. 1895. T. 42. P. 517; Leins P., Merxmüller H. Oxytropis DC. // Flora Europaea. Vol. 2. — Cambridge, 1968. — P. 125 / iNaturalist: Oxytropis foucaudii Gillot.',
    },
    {
        match: /plantarium.*oxytropis bryophila|inaturalist.*oxytropis bryophila|gbif.*oxytropis bryophila/i,
        citation: 'Арктическая флора СССР. Вып. 9, ч. 2. — Л.: Наука, 1986; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989.',
    },
    {
        match: /powo.*oxytropis williamsii|gbif.*oxytropis williamsii|inaturalist.*oxytropis williamsii/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511993-1',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. из Непала // Новости систематики высших растений. 1977. Т. 14. С. 168; Ohashi H. Leguminosae // An Enumeration of the Flowering Plants of Nepal. Vol. 2. — London: British Museum (Natural History), 1979 / Plants of the World Online (POWO): Oxytropis williamsii Vassilcz..',
    },
    {
        match: /efloras.*oxytropis tatarica|powo.*oxytropis tatarica|inaturalist.*oxytropis tatarica/i,
        url: 'https://kew.org',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l’Académie Impériale des Sciences de Saint Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 16; Ali S. I. Papilionaceae // Flora of West Pakistan. № 100. — Karachi, 1977; Zhu X. et al. Flora of China. Vol. 10. — Beijing; St. Louis, 2010 / Plants of the World Online (POWO): Oxytropis tatarica Cambess. ex Bunge.',
    },
    {
        match: /plantarium.*oxytropis.*exserta|powo.*oxytropis.*exserta|inaturalist.*oxytropis.*exserta/i,
        url: 'https://kew.org',
        citation: 'Юрцев Б. А. Новый вид остролодочника с крайнего Северо-Востока Азии (Oxytropis exserta Jurtz.) // Бюллетень Московского общества испытателей природы. Отдел биологический. 1964. Т. 69, вып. 4. С. 114–117; Васильченко И. Т. Род Oxytropis DC. // Арктическая флора СССР. Вып. IX, ч. 2. — Л.: Наука, 1986. С. 79; Павлова Н. С. Род Oxytropis DC. // Сосудистые растения советского Дальнего Востока. Т. 4. — Л.: Наука, 1989. С. 253 / Plants of the World Online (POWO): Oxytropis exserta Jurtzev.',
    },
    {
        match: /определитель сосудистых растений монголии|plantarium.*oxytropis.*mongolica|powo.*oxytropis.*mongolica|inaturalist.*oxytropis.*mongolica|nsc\.ru.*3310/i,
        url: `${BASE_URL}assets/books/grubov-1982.pdf#page=166`,
        fallbackUrl: 'https://kew.org',
        citation: 'Komarov V. L. // Repert. Spec. Nov. Regni Veg. 1914. Vol. 13. P. 226; Грубов В. И. Определитель сосудистых растений Монголии. — Л.: Наука, 1982. — С. 166.',
    },
    {
        match: /plantarium.*oxytropis.*bargusinensis|powo.*oxytropis.*bargusinensis|inaturalist.*oxytropis.*bargusinensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511317-1',
        citation: 'Пешкова Г. А. Новости систематики высших растений. 1979. Т. 15. С. 236; Флора Сибири. Т. 9. 1994 / POWO: Oxytropis bargusinensis Peschkova.',
    },
    {
        match: /plantarium.*oxytropis.*candicans|powo.*oxytropis.*candicans|inaturalist.*oxytropis.*candicans/i,
        url: 'https://kew.org',
        citation: 'Candolle A. P. de. Astragalogia. — Parisiis, 1802. — P. 65; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 48; Положий А. В. Род Oxytropis DC. // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994. — С. 87 / Plants of the World Online (POWO): Oxytropis candicans (Pall.) DC.',
    },
    {
        match: /efloras.*oxytropis.*latibracteata|powo.*oxytropis.*latibracteata|inaturalist.*oxytropis.*latibracteata/i,
        url: 'https://kew.org',
        citation: 'Юрцев Б. А. Новые виды рода Oxytropis DC. из Монголии и Китая // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1959. Т. 19. С. 269; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis: Science Press & Missouri Botanical Garden Press, 2010. — P. 466 / Plants of the World Online (POWO): Oxytropis latibracteata Jurtzev.',
    },
    {
        match: /plantarium.*oxytropis.*chakassiensis|powo.*oxytropis.*chakassiensis|inaturalist.*oxytropis.*chakassiensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511376-1',
        citation: 'Положий А. В. Новые виды остролодочников из Средней Сибири // Систематические заметки по материалам Гербария им. П. Н. Крылова при Томском государственном университете. 1956. Вып. 79–80. С. 1; Положий А. В. Род Oxytropis DC. // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Plants of the World Online (POWO): Oxytropis chakassiensis Polozhij.',
    },
    {
        match: /floranorthamerica.*oxytropis.*nana|powo.*oxytropis.*nana|inaturalist.*oxytropis.*nana/i,
        url: 'https://floranorthamerica.org',
        citation: 'Torrey J., Gray A. A Flora of North America. Vol. 1. — New York: Wiley & Putnam, 1838. — P. 340; Welsh S. L. Oxytropis nana Nutt. // Flora of North America North of Mexico. Vol. 11: Magnoliophyta: Fabaceae, parts 1+2. — New York; Oxford: Oxford University Press, 2023.',
    },
    {
        match: /plantarium.*oxytropis.*inaria|powo.*oxytropis.*inaria|inaturalist.*oxytropis.*inaria|nsc\.ru.*3304/i,
        url: 'assets/books/Kryl.Oxytropis.pdf',
        citation: 'Крылов П. Н. Род Oxytropis DC. // Флора Западной Сибири. Вып. 7. — Томск: Изд-во Том. ун-та, 1933. — С. 1764–1766; Положий А. В. Род Oxytropis DC. // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994. — С. 128 / Плантариум: Oxytropis inaria (Pall.) DC..',
    },
    {
        match: /plantarium.*oxytropis.*sajanensis|powo.*oxytropis.*sajanensis|inaturalist.*oxytropis.*sajanensis/i,
        url: 'https://www.inaturalist.org/taxa/1146898-Oxytropis-sajanensis',
        citation: 'Юрцев Б. А. Новости систематики высших растений. 1964. С. 209; Положий А. В. Род Oxytropis DC. // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / iNaturalist: Oxytropis sajanensis Jurtzev.',
    },
    {
        match: /plantarium.*oxytropis.*albana|powo.*oxytropis.*albana|inaturalist.*oxytropis.*albana/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+albana',
        citation: 'Steven C. Decas plantarum montium Caucasus-Ibericorum // Mémoires de la Société Impériale des Naturalistes de Moscou. 1813. T. 4. P. 54; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis albana Steven.',
    },
    {
        match: /efloras.*oxytropis.*poncinsii|plantarium.*oxytropis.*poncinsii|powo.*oxytropis.*poncinsii|inaturalist.*oxytropis.*poncinsii/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511788-1',
        citation: 'Franchet A. Plantes nouvelles de l’Asie centrale // Bulletin du Muséum d’Histoire Naturelle (Paris). 1896. T. 2. P. 343; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Zhu X. et al. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing; St. Louis, 2010. — P. 468 / Plants of the World Online (POWO): Oxytropis poncinsii Franch.',
    },
    {
        match: /plantarium.*oxytropis.*dasypoda|powo.*oxytropis.*dasypoda|inaturalist.*oxytropis.*dasypoda/i,
        url: 'https://kew.org',
        citation: 'Boissier E. Flora Orientalis. Vol. 2. — Genevae; Basileae, 1872. — P. 506; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Plants of the World Online (POWO): Oxytropis dasypoda Rupr. ex Boiss..',
    },
    {
        match: /plantarium.*oxytropis.*tachtensis|powo.*oxytropis.*tachtensis|inaturalist.*oxytropis.*tachtensis/i,
        url: 'https://plantarium.ru',
        citation: 'Franchet A. Mission Capus: Plantes du Turkestan // Annales des Sciences Naturelles; Botanique, Sér. 6. 1883. T. 15. P. 255; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis tachtensis Franch.',
    },
    {
        match: /plantarium.*oxytropis.*lasiocarpa|powo.*oxytropis.*lasiocarpa|inaturalist.*oxytropis.*lasiocarpa/i,
        url: 'https://plantarium.ru',
        citation: 'Гончаров Н. Ф. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1941. Т. 9, вып. 1. С. 86; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis lasiocarpa Gontsch.',
    },
    {
        match: /plantarium.*oxytropis.*kamelinii|powo.*oxytropis.*kamelinii|inaturalist.*oxytropis.*kamelinii|новости систематики.*oxytropis.*kamelinii/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. // Новости систематики высших растений. 1979. Т. 15. С. 180 / Плантариум: Oxytropis kamelinii Vassilcz.',
    },
    {
        match: /plantarium.*oxytropis.*leptophysa|powo.*oxytropis.*leptophysa|inaturalist.*oxytropis.*leptophysa|флора ссср.*oxytropis.*leptophysa/i,
        url: 'https://www.plantarium.ru/page/image/id/827731.html',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 113; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis leptophysa Bunge.',
    },
    {
        match: /plantarium.*oxytropis.*tyttantha|powo.*oxytropis.*tyttantha|inaturalist.*oxytropis.*tyttantha|флора ссср.*oxytropis.*tyttantha/i,
        url: 'https://www.plantarium.ru/page/view/item/26594.html',
        citation: 'Гончаров Н. Ф. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1941. Т. 9, вып. 1. С. 87; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis tyttantha Gontsch.',
    },
    {
        match: /plantarium.*oxytropis.*litwinowii|powo.*oxytropis.*litwinowii|inaturalist.*oxytropis.*litwinowii|флора ссср.*oxytropis.*litwinowii/i,
        url: 'https://plantarium.ru',
        citation: 'Федченко Б. А. Новые виды туркестанской флоры // Труды Императорского С.-Петербургского ботанического сада. 1905. Т. 24. С. 338; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis litwinowii B.Fedtsch.',
    },
    {
        match: /flora of china.*oxytropis.*proboscidea|efloras.*oxytropis.*proboscidea|powo.*oxytropis.*proboscidea|inaturalist.*oxytropis.*proboscidea/i,
        url: 'http://www.efloras.org/florataxon.aspx?flora_id=2&taxon_id=242335234',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 17; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. P. 457, 497–498.',
    },
    {
        match: /powo.*oxytropis.*amethystea|florealpes.*oxytropis.*amethystea|inaturalist.*oxytropis.*amethystea/i,
        url: 'https://www.inaturalist.org/taxa/1183274-Oxytropis-amethystea',
        citation: 'Arvet-Touvet C. Essai sur les plantes du Dauphiné: diagnose des espèces nouvelles ou douteuses. — Grenoble: Impr. de Prudhomme, 1871. P. 24; POWO / Tela Botanica: Oxytropis amethystea Arv.-Touv.',
    },
    {
        match: /plantarium.*oxytropis.*pseudoleptophysa|powo.*oxytropis.*pseudoleptophysa|inaturalist.*oxytropis.*pseudoleptophysa|флора ссср.*oxytropis.*pseudoleptophysa/i,
        url: 'https://www.plantarium.ru/page/view/item/26481.html',
        citation: 'Борисова А. Г. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1938. Т. 7, вып. 11. С. 235; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis pseudoleptophysa Boriss.',
    },
    {
        match: /plantarium.*oxytropis.*pilosissima|powo.*oxytropis.*pilosissima|inaturalist.*oxytropis.*pilosissima|флора ссср.*oxytropis.*pilosissima/i,
        url: 'https://plantarium.ru',
        citation: 'Введенский А. И. Oxytropis pilosissima Vved. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. С. 547 / Плантариум: Oxytropis pilosissima Vved.',
    },
    {
        match: /plantarium.*oxytropis.*kasakorum|powo.*oxytropis.*kasakorum|inaturalist.*oxytropis.*kasakorum|бот.*журн.*oxytropis.*kasakorum/i,
        url: 'https://www.plantarium.ru/page/view/item/48989.html',
        citation: 'Князев М. С. Заметки по систематике и хорологии видов рода Oxytropis (Fabaceae) на Урале. II. Виды родства Oxytropis ambigua // Ботанический журнал. 2001. Т. 86, № 1. С. 129; Князев М. С. Конспект рода Oxytropis (Fabaceae) Восточной Европы и Урала // Новости систематики высших растений. 2023. Т. 54 / Плантариум: Oxytropis kasakorum Knjaz.',
    },
    {
        match: /byrranga.*oxytropis.*czekanowskii|флора таймыра.*oxytropis.*czekanowskii|флора сибири.*oxytropis.*czekanowskii|powo.*oxytropis.*czekanowskii|inaturalist.*oxytropis.*czekanowskii/i,
        url: 'http://byrranga.ru/fabaceae/oxytropis_czekanowskii/index.htm',
        citation: 'Юрцев Б. А. Oxytropis czekanowskii Jurtz. // Арктическая флора СССР. Вып. IX, ч. 2. — Л.: Наука, 1986. С. 93, 174; Положий А. В. Oxytropis // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Флора Таймыра: Oxytropis czekanowskii Jurtz.',
    },
    {
        match: /флора западной сибири.*oxytropis.*saposhnikovii|крылов.*oxytropis.*saposhnikovii|plantarium.*oxytropis.*saposhnikovii|powo.*oxytropis.*saposhnikovii|inaturalist.*oxytropis.*saposhnikovii/i,
        url: 'https://rusneb.ru/catalog/000199_000009_005410650/',
        citation: 'Крылов П. Н. Новые виды растений из Томской губернии // Труды Императорского С.-Петербургского ботанического сада. 1903. Т. 21, вып. 1. С. 4–5; Крылов П. Н. Род Oxytropis // Флора Западной Сибири. Вып. 7. — Томск, 1933. С. 1713–1766.',
    },
    {
        match: /flora of china.*oxytropis.*hirta|efloras.*oxytropis.*hirta|powo.*oxytropis.*hirta|inaturalist.*oxytropis.*hirta|флора ссср.*oxytropis.*hirta/i,
        url: 'http://efloras.org',
        citation: 'Bunge A. Enumeratio plantarum, quas in China boreali collegit Dr. Al. Bunge. — St. Petersburg, 1833. P. 17 (Mém. Acad. Imp. Sci. St.-Pétersbourg Divers Savans. 1835. T. 2. P. 91); Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. P. 457, 480.',
    },
    {
        match: /nordic.*oxytropis.*sobolevskajae|phytokeys.*oxytropis.*sobolevskajae|красная книга.*тывы.*oxytropis.*sobolevskajae|powo.*oxytropis.*sobolevskajae|inaturalist.*oxytropis.*sobolevskajae/i,
        url: 'https://www.inaturalist.org/ru/taxa/1045008-Oxytropis-sobolevskajae',
        citation: 'Pyak A. I. Oxytropis sobolevskajae sp. nov. (Fabaceae: Papilionoideae) from Tuva Republic, south Siberia, Russia // Nordic Journal of Botany. 2014 (online 2013). Vol. 32, № 2. P. 139–142; Munkhtulga D. et al. // PhytoKeys. 2025. Vol. 266. P. 1–18.',
    },
    {
        match: /plantarium.*oxytropis.*savellanica|flora of china.*oxytropis.*savellanica|powo.*oxytropis.*savellanica|inaturalist.*oxytropis.*savellanica|флора ссср.*oxytropis.*savellanica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+savellanica',
        citation: 'Boissier E. Flora Orientalis. Vol. 2. — Genevae et Basileae: H. Georg, 1872. P. 503; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. 2010. P. 488 / Плантариум: Oxytropis savellanica Bunge ex Boiss.',
    },
    {
        match: /plantarium.*oxytropis.*kubanensis|powo.*oxytropis.*kubanensis|inaturalist.*oxytropis.*kubanensis|флора ссср.*oxytropis.*kubanensis/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+kubanensis',
        citation: 'Лесков А. И. Материалы к флоре Северо-Западного Кавказа // Труды Ботанического музея АН СССР. 1932. Т. 25. С. 24; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis kubanensis Leskov.',
    },
    {
        match: /plantarium.*oxytropis.*kungurensis|powo.*oxytropis.*kungurensis|inaturalist.*oxytropis.*kungurensis|бот.*журн.*oxytropis.*kungurensis/i,
        url: 'https://www.inaturalist.org/ru/taxa/1008053-Oxytropis-kungurensis',
        citation: 'Князев М. С. Новый вид рода Oxytropis // Бот. журн. 1999. Т. 84, № 9. С. 114; Конспект рода Oxytropis // Новости сист. высш. раст. 2023. Т. 54 / Плантариум: Oxytropis kungurensis Knjaz.',
    },
    {
        match: /flora of china.*oxytropis.*racemosa|efloras.*oxytropis.*racemosa|powo.*oxytropis.*racemosa|inaturalist.*oxytropis.*racemosa/i,
        url: 'http://www.efloras.org/florataxon.aspx?flora_id=2&taxon_id=242335247',
        citation: 'Turczaninow N. S. Decades quatuor plantarum hucusque non descriptarum Sibiriae maxime orientalis et confinium incolarum // Bulletin de la Société Impériale des Naturalistes de Moscou. 1832. T. 5. P. 187; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. P. 457, 463.',
    },
    {
        match: /plantarium.*oxytropis.*ornata|powo.*oxytropis.*ornata|inaturalist.*oxytropis.*ornata|флора ссср.*oxytropis.*ornata/i,
        url: 'https://www.plantarium.ru/page/prev/for/182979.html',
        citation: 'Васильченко И. Т. Oxytropis ornata Vassilcz. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. С. 546 / Плантариум: Oxytropis ornata Vassilcz.',
    },
    {
        match: /powo.*oxytropis.*bungei|грубов.*oxytropis.*bungei|plantarium.*oxytropis.*bungei|inaturalist.*oxytropis.*bungei/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511348-1',
        citation: 'Komarov V. L. Ex herbario Horti Botanici Petropolitani: Novitates Asiae orientalis. Decas tertia et quarta // Repertorium Specierum Novarum Regni Vegetabilis. 1914. Vol. 13. P. 229; Грубов В. И. Определитель сосудистых растений Монголии. — Л.: Наука, 1982. С. 166 / POWO: Oxytropis bungei Kom.',
    },
    {
        match: /plantarium.*oxytropis.*michelsonii|powo.*oxytropis.*michelsonii|inaturalist.*oxytropis.*michelsonii|флора ссср.*oxytropis.*michelsonii/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis michelsonii B.Fedtsch.',
    },
    {
        match: /plantarium.*oxytropis.*sewerzowii|powo.*oxytropis.*sewerzowii|inaturalist.*oxytropis.*sewerzowii|флора ссср.*oxytropis.*sewerzowii/i,
        url: 'https://plantarium.ru',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 36; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis sewerzowii Bunge.',
    },
    {
        match: /botany\.cz.*oxytropis.*triflora|powo.*oxytropis.*triflora|inaturalist.*oxytropis.*triflora|observation\.org.*oxytropis.*triflora/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511950-1',
        citation: 'Hoppe D. H. Oxytropis triflora // Sturm J. W. Deutschlands Flora in Abbildungen nach der Natur mit Beschreibungen. Abt. 1, Phanerogamen. 1827. Heft 49 (Bd. 12) / POWO: Oxytropis triflora Hoppe.',
    },
    {
        match: /plantarium.*oxytropis.*microsphaera|powo.*oxytropis.*microsphaera|inaturalist.*oxytropis.*microsphaera|флора ссср.*oxytropis.*microsphaera/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+microsphaera',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 64; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis microsphaera Bunge.',
    },
    {
        match: /flora of china.*oxytropis.*yunnanensis|efloras.*oxytropis.*yunnanensis|powo.*oxytropis.*yunnanensis|inaturalist.*oxytropis.*yunnanensis/i,
        url: 'http://efloras.org/florataxon.aspx?flora_id=2&taxon_id=200012266',
        citation: 'Franchet A. Plantae Delavayanae. — Paris: Paul Klincksieck, 1890. P. 163; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. P. 457, 495.',
    },
    {
        match: /alpine garden society.*oxytropis.*japonica|wfo.*oxytropis.*japonica|powo.*oxytropis.*japonica|inaturalist.*oxytropis.*japonica/i,
        url: 'https://www.worldfloraonline.org/taxon/wfo-0000192287',
        citation: 'Maximowicz C. J. Diagnoses plantarum novarum asiaticarum. VI // Bulletin de l\'Académie Impériale des Sciences de Saint-Pétersbourg, Sér. 3. 1886. T. 31. P. 27; World Flora Online / Alpine Garden Society: Oxytropis japonica Maxim.',
    },
    {
        match: /флора ссср.*oxytropis.*carpatica|flora europaea.*oxytropis.*carpatica|botany\.cz.*oxytropis.*carpatica|powo.*oxytropis.*carpatica|inaturalist.*oxytropis.*carpatica/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Uechtritz R. Oxytropis carpatica // Österreichische Botanische Zeitschrift. 1864. Bd. 14, № 7. S. 218–219; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. С. 16; Leins P., Merxmüller H. Oxytropis // Flora Europaea. Vol. 2. 1968. P. 125.',
    },
    {
        match: /plantarium.*oxytropis.*stenofoliola|флора сибири.*oxytropis.*stenofoliola|красная книга.*хакасии.*oxytropis.*stenofoliola|powo.*oxytropis.*stenofoliola|inaturalist.*oxytropis.*stenofoliola/i,
        url: 'https://plantarium.ru',
        citation: 'Положий А. В. Новые виды рода Oxytropis DC. из Средней Сибири // Систематические заметки по материалам Гербария им. П. Н. Крылова при Томском государственном университете. 1965. № 83. С. 9; Положий А. В. Oxytropis // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Плантариум: Oxytropis stenofoliola Polozhij.',
    },
    {
        match: /plantarium.*oxytropis.*fedtschenkoana|флора ссср.*oxytropis.*fedtschenkoana|красная книга.*узбекистана.*oxytropis.*fedtschenkoana|powo.*oxytropis.*fedtschenkoana|inaturalist.*oxytropis.*fedtschenkoana/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т. Oxytropis fedtschenkoana Vassilcz. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. С. 551 / Плантариум: Oxytropis fedtschenkoana Vassilcz.',
    },
    {
        match: /flora of north america.*oxytropis.*kobukensis|natureserve.*oxytropis.*kobukensis|powo.*oxytropis.*kobukensis|inaturalist.*oxytropis.*kobukensis|nps.*oxytropis.*kobukensis/i,
        url: 'https://powo.science.kew.org/taxon/317454-2',
        citation: 'Welsh S. L. Legumes of Alaska II: Oxytropis DC. // Iowa State College Journal of Science. 1967. Vol. 41, № 3. P. 277–303; Flora of North America North of Mexico. Vol. 11: Magnoliophyta: Fabaceae, parts 1+2. — New York: Oxford University Press, 2023 / POWO: Oxytropis kobukensis S.L.Welsh.',
    },

    {
        match: /plantarium.*oxytropis.*trichocalycina|flora of china.*oxytropis.*trichocalycina|powo.*oxytropis.*trichocalycina|inaturalist.*oxytropis.*trichocalycina|флора ссср.*oxytropis.*trichocalycina/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+trichocalycina',
        citation: 'Boissier E. Flora Orientalis. Vol. 2. — Genevae et Basileae: H. Georg, 1872. P. 502; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. 2010. P. 499 / Плантариум: Oxytropis trichocalycina Bunge ex Boiss.',
    },
    {
        match: /определитель растений монголии|определитель сосудистых растений монголии|грубов.*1982/i,
        url: `${import.meta.env.BASE_URL}assets/books/grubov-1982.pdf`,
        citation: 'Грубов В. И. Определитель сосудистых растений Монголии (с атласом). — Л.: Наука, 1982. С. 162; Палибин И. В. Новые виды монгольской флоры // Известия Имп. С.-Петерб. бот. сада. 1906. Т. 6, вып. 1. С. 24–25.',
    },
    {
        match: /флора западной сибири.*oxytropis.*malacophylla|крылов.*oxytropis.*malacophylla|plantarium.*oxytropis.*malacophylla|powo.*oxytropis.*malacophylla|inaturalist.*oxytropis.*malacophylla/i,
        url: 'https://rusneb.ru',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 101; Крылов П. Н. Род Oxytropis // Флора Западной Сибири. Вып. 7. — Томск, 1933. С. 1713–1766.',
    },
    {
        match: /plantarium.*oxytropis.*ivdelensis|powo.*oxytropis.*ivdelensis|inaturalist.*oxytropis.*ivdelensis|бот.*журн.*oxytropis.*ivdelensis/i,
        url: 'https://www.plantarium.ru/page/view/item/46858.html',
        citation: 'Князев М. С. Заметки по систематике и хорологии видов рода Oxytropis (Fabaceae) на Урале. I. Виды, близкие к Oxytropis uralensis // Ботанический журнал. 1999. Т. 84, № 9. С. 119–121; Конспект рода Oxytropis (Fabaceae) Восточной Европы и Урала // Новости систематики высших растений. 2023. Т. 54 / Плантариум: Oxytropis ivdelensis Knjaz.',
    },
    {
        match: /plantarium.*oxytropis.*macrocarpa|powo.*oxytropis.*macrocarpa|inaturalist.*oxytropis.*macrocarpa|флора ссср.*oxytropis.*macrocarpa/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+macrocarpa',
        citation: 'Karelin G. S., Kirilow I. P. Enumeratio plantarum in desertis Songoriae orientalis et in jugo alatavico anno 1841 collectarum // Bulletin de la Société Impériale des Naturalistes de Moscou. 1842. T. 15, № 2. P. 326; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis macrocarpa Kar. & Kir.',
    },
    {
        match: /plantarium.*oxytropis.*capusii|powo.*oxytropis.*capusii|inaturalist.*oxytropis.*capusii|флора ссср.*oxytropis.*capusii/i,
        url: 'https://www.plantarium.ru/page/image/id/709418.html',
        citation: 'Franchet A. Plantes du Turkestan: Mission Capus // Annales des Sciences Naturelles; Botanique, Sér. 6. 1883. T. 15. P. 259; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis capusii Franch.',
    },
    {
        match: /plantarium.*oxytropis.*submutica|wfo.*oxytropis.*submutica|powo.*oxytropis.*submutica|inaturalist.*oxytropis.*submutica|флора ссср.*oxytropis.*submutica/i,
        url: 'https://www.plantarium.ru/page/image/id/96681.html',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 50; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis submutica Bunge.',
    },
    {
        match: /флора западной сибири.*oxytropis.*confusa|крылов.*oxytropis.*confusa|plantarium.*oxytropis.*confusa|powo.*oxytropis.*confusa|inaturalist.*oxytropis.*confusa/i,
        url: 'https://rusneb.ru/catalog/000199_000009_005410650/',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 80; Крылов П. Н. Род Oxytropis // Флора Западной Сибири. Вып. 7. — Томск, 1933. С. 1713–1766.',
    },
    {
        match: /byrranga.*oxytropis.*tichomirovii|флора таймыра.*oxytropis.*tichomirovii|флора сибири.*oxytropis.*tichomirovii|powo.*oxytropis.*tichomirovii|inaturalist.*oxytropis.*tichomirovii/i,
        url: 'http://byrranga.ru/fabaceae/oxytropis_tichomirovii/index.htm',
        citation: 'Юрцев Б. А. Oxytropis tichomirovii Jurtz. // Арктическая флора СССР. Вып. IX, ч. 2. — Л.: Наука, 1986. С. 86, 173; Положий А. В. Oxytropis // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Флора Таймыра: Oxytropis tichomirovii Jurtz.',
    },
    {
        match: /определитель растений монголии|определитель сосудистых растений монголии|грубов.*1982/i,
        url: `${import.meta.env.BASE_URL}assets/books/grubov-1982.pdf`,
        citation: 'Улзийхутаг Н. Новые виды рода Oxytropis DC. из Монголии // Ботанический журнал. 1979. Т. 64, № 9. С. 1229; Грубов В. И. Определитель сосудистых растений Монголии (с атласом). — Л.: Наука, 1982. С. 166.',
    },
    {
        match: /flora of china.*oxytropis.*densa|efloras.*oxytropis.*densa|powo.*oxytropis.*densa|inaturalist.*oxytropis.*densa/i,
        url: 'http://www.efloras.org/florataxon.aspx?flora_id=2&taxon_id=242335112',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 24; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. P. 457, 488.',
    },
    {
        match: /определитель растений монголии|определитель сосудистых растений монголии|грубов.*1982/i,
        url: `${import.meta.env.BASE_URL}assets/books/grubov-1982.pdf`,
        citation: 'Федченко Б. А., Базилевская Н. А. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Главного ботанического сада РСФСР. 1922. Т. 3. С. 28; Грубов В. И. Определитель сосудистых растений Монголии (с атласом). — Л.: Наука, 1982. С. 162.',
    },
    {
        match: /plantarium.*oxytropis.*chesneyoides|powo.*oxytropis.*chesneyoides|inaturalist.*oxytropis.*chesneyoides|флора ссср.*oxytropis.*chesneyoides/i,
        url: 'https://www.plantarium.ru/page/image/id/607853.html',
        citation: 'Гончаров Н. Ф. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1941. Т. 9, вып. 1. С. 85; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis chesneyoides Gontsch.',
    },
    {
        match: /plantarium.*oxytropis.*wrangelii|powo.*oxytropis.*wrangelii|inaturalist.*oxytropis.*wrangelii|арктическая флора.*oxytropis.*wrangelii/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+wrangelii',
        citation: 'Юрцев Б. А. Новые таксоны рода Oxytropis DC. с острова Врангеля // Бюллетень Московского общества испытателей природы. Отдел биологический. 1978. Т. 83, вып. 1. С. 127; Юрцев Б. А. Арктическая флора СССР. Вып. IX, ч. 2. — Л.: Наука, 1986 / Плантариум: Oxytropis wrangelii Jurtzev.',
    },
    {
        match: /plantarium.*oxytropis.*ugamica|powo.*oxytropis.*ugamica|inaturalist.*oxytropis.*ugamica|флора ссср.*oxytropis.*ugamica/i,
        url: 'https://www.plantarium.ru/page/image/id/805894.html',
        citation: 'Гончаров Н. Ф. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1947. Т. 10. С. 87; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis ugamica Gontsch.',
    },
    {
        match: /plantarium.*oxytropis.*tianschanica|flora of china.*oxytropis.*tianschanica|powo.*oxytropis.*tianschanica|inaturalist.*oxytropis.*tianschanica|флора ссср.*oxytropis.*tianschanica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+tianschanica',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l\'Académie Impériale des Sciences de Saint-Pétersbourg, Sér. 7. 1869. T. 14, № 4. P. 43; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis // Flora of China. Vol. 10. 2010 / Плантариум: Oxytropis tianschanica Bunge.',
    },
    {
        match: /flora iberica.*oxytropis.*jabalambrensis|miteco.*oxytropis.*jabalambrensis|powo.*oxytropis.*jabalambrensis|inaturalist.*oxytropis.*jabalambrensis/i,
        url: 'https://www.miteco.gob.es/content/dam/miteco/es/biodiversidad/temas/inventarios-nacionales/Oxytropis_jabalambrensis_tcm30-200470.pdf',
        citation: 'Pau C. Notas botánicas a la flora española. Fasc. 6. — Madrid, 1895. P. 46 (sub Astragalus jabalambrensis); Podlech D. Oxytropis jabalambrensis // Sendtnera. 1998. Vol. 5. P. 255; Flora Iberica. Vol. 7(1). — Madrid: CSIC, 1999.',
    },
    {
        match: /plantarium.*oxytropis.*baissunensis|powo.*oxytropis.*baissunensis|inaturalist.*oxytropis.*baissunensis|turczaninowia.*oxytropis.*baissunensis/i,
        url: 'https://www.plantarium.ru/lang/en/page/prev/for/705024.html',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. из Средней Азии // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1960. Т. 20. С. 240 / Плантариум: Oxytropis baissunensis Vassilcz.',
    },
    {
        match: /plantarium.*oxytropis.*interposita|красная книга.*бурятии.*oxytropis.*interposita|флора сибири.*oxytropis.*interposita|powo.*oxytropis.*interposita|inaturalist.*oxytropis.*interposita/i,
        url: 'https://www.plantarium.ru/page/image/id/466493.html',
        citation: 'Сипливинский В. Н. Новые виды рода Oxytropis DC. с Баргузинского хребта // Новости систематики высших растений. 1966. Т. 3. С. 166; Красная книга Республики Бурятия. — Улан-Удэ, 2023 / Плантариум: Oxytropis interposita Sipliv.',
    },
    {
        match: /plantarium.*oxytropis.*terekensis|powo.*oxytropis.*terekensis|inaturalist.*oxytropis.*terekensis|флора ссср.*oxytropis.*terekensis/i,
        url: 'https://www.plantarium.ru/page/image/id/782939.html',
        citation: 'Федченко Б. А. Oxytropis terekensis B.Fedtsch. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis terekensis B.Fedtsch.',
    },
    {
        match: /plantarium.*oxytropis.*gorodkovii|флора таймыра.*oxytropis.*gorodkovii|powo.*oxytropis.*gorodkovii|inaturalist.*oxytropis.*gorodkovii|арктическая флора.*oxytropis.*gorodkovii/i,
        url: 'https://plantarium.ru',
        citation: 'Юрцев Б. А. Oxytropis gorodkovii Jurtz. // Арктическая флора СССР. Вып. IX, ч. 2. — Л.: Наука, 1986. С. 87, 173; Положий А. В. Oxytropis // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Плантариум: Oxytropis gorodkovii Jurtzev.',
    },
    {
        match: /flora europaea.*oxytropis.*prenja|powo.*oxytropis.*prenja|inaturalist.*oxytropis.*prenja|gbif.*oxytropis.*prenja/i,
        url: 'https://kew.org',
        citation: 'Beck von Mannagetta G. Flora von Südbosnien und der angrenzenden Hercegovina // Annalen des K. K. Naturhistorischen Hofmuseums. 1887. Bd. 2. S. 126 (sub Oxytropis halleri var. prenja); Beck von Mannagetta G. Flora Bosne, Hercegovine i Novopazarskog Sandžaka. 1927; Leins P., Merxmüller H. Oxytropis // Flora Europaea. Vol. 2. 1968. P. 125 / POWO: Oxytropis prenja (Beck) Beck.',
    },
    {
        match: /flora europaea.*oxytropis.*carinthiaca|powo.*oxytropis.*carinthiaca|inaturalist.*oxytropis.*carinthiaca|gbif.*oxytropis.*carinthiaca/i,
        url: 'https://kew.org',
        citation: 'Fischer-Ooster C. von. Rubi Bernenses / Neue Pflanzenarten // Mittheilungen der Naturforschenden Gesellschaft in Bern. 1854. S. 66; Leins P., Merxmüller H. Oxytropis // Flora Europaea. Vol. 2. 1968. P. 125 / POWO: Oxytropis carinthiaca Fisch.-Oost.',
    },
    {
        match: /plantarium.*oxytropis.*selengensis|флора сибири.*oxytropis.*selengensis|powo.*oxytropis.*selengensis|inaturalist.*oxytropis.*selengensis|флора ссср.*oxytropis.*selengensis/i,
        url: 'https://plantarium.ru',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de St.-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 110; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948; Положий А. В. Oxytropis // Флора Сибири. Т. 9. — Новосибирск: Наука, 1994 / Плантариум: Oxytropis selengensis Bunge.',
    },
    {
        match: /plantarium.*oxytropis.*tschujae|флора западной сибири.*oxytropis.*tschujae|powo.*oxytropis.*tschujae|inaturalist.*oxytropis.*tschujae|флора ссср.*oxytropis.*tschujae/i,
        url: 'https://plantarium.ru',
        citation: 'Bunge A. Species generis Oxytropis DC. // Mémoires de l\'Académie Impériale des Sciences de Saint-Pétersbourg, Sér. 7. 1869. T. 14, № 4. P. 88; Крылов П. Н. Флора Западной Сибири. Вып. 7. — Томск, 1933. С. 1713–1766 / Плантариум: Oxytropis tschujae Bunge.',
    },
    {
        match: /определитель растений монголии|определитель сосудистых растений монголии|грубов.*1982/i,
        url: `${import.meta.env.BASE_URL}assets/books/grubov-1982.pdf`,
        citation: 'Улзийхутаг Н. Новые виды рода Oxytropis DC. из Монголии // Ботанический журнал. 1979. Т. 64, № 9. С. 1228; Грубов В. И. Определитель сосудистых растений Монголии (с атласом). — Л.: Наука, 1982. С. 164.',
    },
    {
        match: /plantarium.*oxytropis.*argentata|флора западной сибири.*oxytropis.*argentata|powo.*oxytropis.*argentata|inaturalist.*oxytropis.*argentata|флора ссср.*oxytropis.*argentata/i,
        url: 'https://plantarium.ru',
        citation: 'Pallas P. S. Species Astragalorum descriptae et iconibus coloratis illustratae. — Lipsiae, 1800. P. 60, tab. 48 (sub Astragalus argentatus); Persoon C. H. Synopsis plantarum. Vol. 2. — Parisiis, 1807. P. 331; Крылов П. Н. Флора Западной Сибири. Вып. 7. — Томск, 1933. С. 1713–1766; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis argentata (Pall.) Pers.',
    },
    {
        match: /plantarium.*oxytropis.*arassanica|powo.*oxytropis.*arassanica|inaturalist.*oxytropis.*arassanica|флора ссср.*oxytropis.*arassanica/i,
        url: 'https://plantarium.ru',
        citation: 'Гончаров Н. Ф. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1947. Т. 10. С. 85; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis arassanica Gontsch.',
    },
    {
        match: /plantarium.*oxytropis.*trajectorum|powo.*oxytropis.*trajectorum|inaturalist.*oxytropis.*trajectorum|флора ссср.*oxytropis.*trajectorum/i,
        url: 'https://plantarium.ru',
        citation: 'Федченко Б. А. Oxytropis trajectorum B.Fedtsch. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis trajectorum B.Fedtsch.',
    },
    {
        match: /plantarium.*oxytropis.*gymnogyne|powo.*oxytropis.*gymnogyne|inaturalist.*oxytropis.*gymnogyne|флора ссср.*oxytropis.*gymnogyne/i,
        url: 'https://plantarium.ru',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l\'Académie Impériale des Sciences de Saint-Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 42; Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis gymnogyne Bunge.',
    },
    {
        match: /plantarium.*oxytropis.*ferganensis|powo.*oxytropis.*ferganensis|inaturalist.*oxytropis.*ferganensis|флора ссср.*oxytropis.*ferganensis/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т. Oxytropis ferganensis Vassilcz. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis ferganensis Vassilcz.',
    },
    {
        match: /plantarium.*oxytropis.*almaatensis|красная книга.*казахстана.*oxytropis.*almaatensis|флора казахстана.*oxytropis.*almaatensis|powo.*oxytropis.*almaatensis|inaturalist.*oxytropis.*almaatensis/i,
        url: 'https://plantarium.ru',
        citation: 'Байтенов М. С. Новые виды рода Oxytropis DC. из Казахстана // Ботанические материалы Гербария Института ботаники АН Казахской ССР. 1966. Вып. 4. С. 42; Красная книга Республики Казахстан. Т. 2: Растения / Плантариум: Oxytropis almaatensis Bajtenov.',
    },
    {
        match: /определитель растений средней азии.*oxytropis.*pseudorosea|красная книга.*узбекистана.*oxytropis.*pseudorosea|plantarium.*oxytropis.*pseudorosea/i,
        url: 'https://www.plantarium.ru/page/view/item/26482.html',
        citation: 'Филимонова З. Н. Новые виды рода Oxytropis DC. из Средней Азии // Ботанические материалы Гербария Института ботаники АН Узбекской ССР. 1982. Вып. 20. С. 43–44; Определитель растений Средней Азии. Т. 7. Ташкент, 1983 / Плантариум: Oxytropis pseudorosea Filim.',
    },
    {
        match: /flora of japan.*oxytropis.*megalantha|plants of the world online.*oxytropis.*megalantha|powo.*oxytropis.*megalantha/i,
        url: 'https://kew.org',
        citation: 'Boissieu H. de. Les Légumineuses du Japon // Bulletin de l’Herbier Boissier. 1898. Vol. 6. P. 680; Flora of Japan / Plants of the World Online (Kew): Oxytropis megalantha H. Boissieu.',
    },
    {
        match: /flora of japan.*oxytropis.*megalantha|plants of the world online.*oxytropis.*megalantha|powo.*oxytropis.*megalantha/i,
        url: 'https://kew.org',
        citation: 'Boissieu H. de. Les Légumineuses du Japon // Bulletin de l’Herbier Boissier. 1898. Vol. 6. P. 680; Flora of Japan / Plants of the World Online (Kew): Oxytropis megalantha H. Boissieu.',
    },
    {
        match: /флора ссср.*oxytropis.*ochotensis|флора сибири.*oxytropis.*ochotensis|plantarium.*oxytropis.*ochotensis/i,
        url: 'https://www.plantarium.ru/page/view/item/26448/taxon/115648.html',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 53; Положий А. В. Oxytropis — Остролодочник // Флора Сибири. Т. 9. Новосибирск: Наука, 1994. С. 88 / Плантариум: Oxytropis ochotensis Bunge.',
    },
    {
        match: /флора ссср.*oxytropis.*rosea|plantarium.*oxytropis.*rosea/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+rosea',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 33 / Плантариум: Oxytropis rosea Bunge.',
    },
    {
        match: /флора ссср.*oxytropis.*macrodonta|plantarium.*oxytropis.*macrodonta/i,
        url: 'https://www.plantarium.ru/page/view/item/26400.html',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 102 / Плантариум: Oxytropis macrodonta Gontsch.',
    },
    {
        match: /флора ссср.*oxytropis.*leucocyanea|plantarium.*oxytropis.*leucocyanea/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+leucocyanea',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 91 / Плантариум: Oxytropis leucocyanea Bunge.',
    },
    {
        match: /flora of china.*oxytropis.*stracheyana|flora of pakistan.*oxytropis.*stracheyana|plants of the world online.*oxytropis.*stracheyana|powo.*oxytropis.*stracheyana/i,
        url: 'https://kew.org',
        citation: 'Bunge A. A. Species generis Oxytropis DC. // Mémoires de l’Académie Impériale des Sciences de Saint Pétersbourg, Sér. 7. 1874. T. 22, № 1. P. 62; Flora of China. Vol. 10. 2010. P. 478 / Plants of the World Online (Kew): Oxytropis stracheyana Bunge.',
    },
    {
        match: /флора сибири.*oxytropis.*tompudae|красная книга.*oxytropis.*tompudae|plantarium.*oxytropis.*tompudae/i,
        url: 'https://www.plantarium.ru/page/samples/taxon/26576.html',
        citation: 'Положий А. В. Oxytropis — Остролодочник // Флора Сибири. Т. 9. Новосибирск: Наука, 1994. С. 103; Попов М. Г. Флора Средней Сибири. Т. 1. 1957. С. 342 / Плантариум: Oxytropis tompudae Popov.',
    },
    {
        match: /флора ссср.*oxytropis.*gmelinii|plantarium.*oxytropis.*gmelinii/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+gmelinii',
        citation: 'Борисова А. Г., Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 221 / Плантариум: Oxytropis gmelinii Fisch. ex Boriss.',
    },
    {
        match: /флора ссср.*oxytropis.*albovillosa|plantarium.*oxytropis.*albovillosa/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 56 / Плантариум: Oxytropis albovillosa B. Fedtsch..',
    },
    {
        match: /флора сибири.*oxytropis.*verticillaris|флора ссср.*oxytropis.*verticillaris|plantarium.*oxytropis.*verticillaris|powo.*oxytropis.*verticillaris/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511712-1',
        citation: 'Положий А. В. Oxytropis — Остролодочник // Флора Сибири. Т. 9. Новосибирск: Наука, 1994. С. 104; Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 210 / POWO: Oxytropis myriophylla (syn. O. verticillaris)',
    },
    {
        match: /kew.*oxytropis.*anertii|powo.*oxytropis.*anertii|plants of the world online.*oxytropis.*anertii|flora of china.*oxytropis.*anertii|efloras.*242335070/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511280-1',
        citation: 'Nakai T. // Report of the First Scientific Expedition to Manchoukuo. Sect. IV, Pt. 2. 1935. P. 125; Zhu X. Y. et al. Oxytropis DC. // Flora of China. Vol. 10. 2010. P. 481, 484; Plants of the World Online (Kew): Oxytropis anertii Nakai.',
    },
    {
        match: /oxytropis.*multiceps/i,
        url: 'https://www.inaturalist.org/taxa/166020-Oxytropis-multiceps',
        citation: 'Torrey J., Gray A. A Flora of North America. Vol. 1. — New York: Wiley & Putnam, 1838. — P. 341; Welsh S. L. Oxytropis multiceps Nutt. // Flora of North America North of Mexico. Vol. 11. — New York; Oxford: Oxford University Press, 2023.',
    },
    {
        match: /флора ссср.*oxytropis.*platonychia|plantarium.*oxytropis.*platonychia/i,
        url: 'https://www.plantarium.ru/page/samples/taxon/26469.html',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 81 / Плантариум: Oxytropis platonychia Bunge.',
    },
    {
        match: /арктическая флора ссср.*oxytropis.*uniflora|сосудистые растения советского дальнего востока.*oxytropis.*uniflora|powo.*oxytropis.*uniflora/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:935952-1',
        citation: 'Юрцев Б. А. Новые таксоны рода Oxytropis DC. с острова Врангеля // Бюллетень МОИП. Отд. биол. 1978. Т. 83, вып. 1. С. 129; Юрцев Б. А. Арктическая флора СССР. Вып. 9, ч. 2. Л.: Наука, 1986. С. 83; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. Л.: Наука, 1989. С. 255.',
    },
    {
        match: /флора ссср.*oxytropis.*stenophylla|флора сибири.*oxytropis.*stenophylla|plantarium.*oxytropis.*stenophylla/i,
        url: 'https://www.plantarium.ru/page/view/item/26544.html',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 107; Положий А. В. Oxytropis — Остролодочник // Флора Сибири. Т. 9. Новосибирск: Наука, 1994. С. 99 / Плантариум: Oxytropis stenophylla Bunge.',
    },
    {
        match: /plantarium.*oxytropis.*ponomarjevii|красная книга.*oxytropis.*ponomarjevii/i,
        url: 'https://www.plantarium.ru/page/view/item/46786.html',
        citation: 'Князев М. С. Ботанический журнал. 2001. Т. 86, № 1. С. 132; Конспект рода Oxytropis Восточной Европы и Урала // Новости систематики высших растений. 2023. Т. 54 / Плантариум: Oxytropis ponomarjevii Knjaz.',
    },
    {
        match: /flora of china.*oxytropis.*chinglingensis|kew.*oxytropis.*chinglingensis|powo.*oxytropis.*chinglingensis|efloras.*242335097/i,
        url: 'https://kew.org',
        citation: 'Chang C. W. Flora Tsinlingensis. Vol. 1(3). 1981. P. 446; Zhu X. Y. et al. Oxytropis DC. // Flora of China. Vol. 10. 2010. P. 475 / Plants of the World Online (Kew): Oxytropis chinglingensis C.W.Chang.',
    },
    {
        match: /plantarium.*oxytropis.*lithophila|определитель растений средней азии.*oxytropis.*lithophila|powo.*oxytropis.*lithophila/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+lithophila',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1960. Т. 20. С. 242; Определитель растений Средней Азии. Т. 7. Ташкент, 1983 / Плантариум: Oxytropis lithophila Vassilcz..',
    },
    {
        match: /флора ссср.*oxytropis.*chiliophylla|plantarium.*oxytropis.*chiliophylla|powo.*oxytropis.*chiliophylla/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+chiliophylla',
        citation: 'Шишкин Б. К. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 218 / Плантариум: Oxytropis chiliophylla Royle ex Benth.',
    },
    {
        match: /флора ссср.*oxytropis.*meinshausenii|flora of china.*oxytropis.*meinshausenii|plantarium.*oxytropis.*meinshausenii/i,
        url: 'https://plantarium.ru',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 22; Zhu X. Y. et al. Oxytropis DC. // Flora of China. Vol. 10. 2010 / Плантариум: Oxytropis meinshausenii Schrenk.',
    },
    {
        match: /plantarium.*oxytropis.*sibajensis|красная книга.*oxytropis.*sibajensis/i,
        url: 'https://www.plantarium.ru/page/view/item/47783.html',
        citation: 'Князев М. С. Заметки по систематике и хорологии видов рода Oxytropis (Fabaceae) на Урале. III. Виды, близкие к Oxytropis gmelinii // Ботанический журнал. 2001. Т. 86, № 2. С. 85; Конспект рода Oxytropis (Fabaceae) Восточной Европы и Урала // Новости систематики высших растений. 2023. Т. 54 / Плантариум: Oxytropis sibajensis Knjaz.',
    },
    {
        match: /сосудистые растения советского дальнего востока.*oxytropis.*vasskovskyi|арктическая флора ссср.*oxytropis.*vasskovskyi|inaturalist.*oxytropis.*vasskovskyi/i,
        url: 'https://inaturalist.org',
        citation: 'Юрцев Б. А. Новости систематики высших растений. 1964. С. 207; Юрцев Б. А. Арктическая флора СССР. Вып. 9, ч. 2. Л.: Наука, 1986; Павлова Н. С. Сосудистые растения советского Дальнего Востока. Т. 4. Л.: Наука, 1989. С. 244 / iNaturalist: Oxytropis vasskovskyi Jurtzev.',
    },
    {
        match: /флора ссср.*oxytropis.*jucunda|plantarium.*oxytropis.*jucunda/i,
        url: 'https://www.plantarium.ru/page/samples/taxon/26346.html',
        citation: 'Введенский А. И. Oxytropis jucunda Vved. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 549 / Плантариум: Oxytropis jucunda Vved.',
    },
    {
        match: /флора ссср.*oxytropis.*brevicaulis|флора сибири.*oxytropis.*brevicaulis|флора западной сибири.*oxytropis.*brevicaulis|plantarium.*oxytropis.*brevicaulis/i,
        url: 'https://www.plantarium.ru/page/view/item/26234.html',
        citation: 'Васильченко И. Т., Федченко Б. А. Род Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 161; Положий А. В. Oxytropis — Остролодочник // Флора Сибири. Т. 9. Новосибирск: Наука, 1994. С. 91; Крылов П. Н. Флора Западной Сибири. Вып. 7. Томск, 1933. С. 1733 / Плантариум: Oxytropis brevicaulis Ledeb..',
    },
    {
        match: /флора сибири.*oxytropis.*bargusinica|флора ссср.*oxytropis.*bargusinica|plantarium.*oxytropis.*bargusinica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+bargusinica',
        citation: 'Короткий М. Ф. Новые виды растений из Забайкалья // Труды Ботанического музея Имп. АН. 1914. Вып. 12. С. 24; Положий А. В. Oxytropis — Остролодочник // Флора Сибири. Т. 9. Новосибирск: Наука, 1994. С. 105 (sub O. glandulosa); Васильченко И. Т., Федченко Б. А. Флора СССР. Т. 13. 1948. С. 225 / Плантариум: Oxytropis bargusinica Korotky.',
    },
    {
        match: /определитель сосудистых растений монголии.*oxytropis.*diantha|plantarium.*oxytropis.*diantha/i,
        url: 'https://www.plantarium.ru/page/image/id/630370.html',
        citation: 'Maximowicz C. J. Diagnoses plantarum novarum asiaticarum. III // Bulletin de l’Académie Impériale des Sciences de Saint-Pétersbourg. 1880. T. 26. P. 470; Грубов В. И. Определитель сосудистых растений Монголии. Л.: Наука, 1982 / Плантариум: Oxytropis diantha Bunge ex Maxim.',
    },
    {
        match: /флора ссср.*oxytropis.*brachycarpa|plantarium.*oxytropis.*brachycarpa/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+brachycarpa',
        citation: 'Васильченко И. Т. Oxytropis brachycarpa Vassilcz. // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948. С. 545 / Плантариум: Oxytropis brachycarpa Vassilcz.',
    },
    {
        match: /определитель растений средней азии.*oxytropis.*ervicarpa|plantarium.*oxytropis.*ervicarpa/i,
        url: 'https://www.plantarium.ru/page/view/item/26287.html',
        citation: 'Филимонова З. Н. Oxytropis ervicarpa Vved. ex Filimonova // Определитель растений Средней Азии. Т. 6. Ташкент: Фан, 1981 / Плантариум: Oxytropis ervicarpa Vved. ex Filimonova.',
    },
    {
        match: /флора ссср.*oxytropis.*semenowii|plantarium.*oxytropis.*semenowii/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+semenowii',
        citation: 'Васильченко И. Т., Федченко Б. А. Oxytropis semenowii Bunge // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis semenowii Bunge.',
    },
    {
        match: /flora of china.*oxytropis.*sericopetala|powo.*oxytropis.*sericopetala|efloras.*oxytropis.*sericopetala/i,
        url: '',
        citation: 'Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis sericopetala Prain ex C.E.C. Fisch. // Flora of China. Vol. 10 (Fabaceae). Beijing; St. Louis, 2010 / POWO (Plants of the World Online).',
    },
    {
        match: /определитель растений средней азии.*oxytropis.*anaulgensis|plantarium.*oxytropis.*anaulgensis/i,
        url: 'https://www.plantarium.ru/page/view/item/26197.html',
        citation: 'Павлов Н. В. Oxytropis anaulgensis Pavlov // Вестник АН Казахской ССР. 1954. № 8 (113). С. 131 / Определитель растений Средней Азии. Т. 6. Ташкент: Фан, 1981 / Плантариум: Oxytropis anaulgensis Pavlov.',
    },
    {
        match: /флора ссср.*oxytropis.*tschimganica|plantarium.*oxytropis.*tschimganica/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+tschimganica',
        citation: 'Гончаров Н. Ф. Oxytropis tschimganica Gontsch. // Ботанические материалы Гербария БИН АН СССР. Т. 10. 1947. С. 85 / Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis tschimganica Gontsch.',
    },
    {
        match: /флора сибири.*oxytropis.*oxyphylloides|plantarium.*oxytropis.*oxyphylloides/i,
        url: 'https://www.plantarium.ru/page/image/id/772943.html',
        citation: 'Попов М. Г. Oxytropis oxyphylloides Popov // Флора Средней Сибири. Т. 1. М.; Л.: Изд-во АН СССР, 1957 / Положий А. В. Флора Сибири. Т. 9. Новосибирск: Наука, 1994 / Плантариум: Oxytropis oxyphylloides Popov.',
    },
    {
        match: /annotated checklist of the flowering plants of nepal.*oxytropis.*duthieana|powo.*oxytropis.*duthieana|phyton.*oxytropis.*duthieana/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511440-1',
        citation: 'Ali S. I. Oxytropis duthieana Ali // Phyton (Horn). 1959. Vol. 8. P. 58, fig. 1 H–O / Annotated Checklist of the Flowering Plants of Nepal (eFloras) / POWO (Plants of the World Online).',
    },
    {
        match: /флора ссср.*oxytropis.*lehmannii|plantarium.*oxytropis.*lehmannii/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+lehmannii',
        citation: 'Васильченко И. Т., Федченко Б. А. Oxytropis lehmannii Bunge // Флора СССР. Т. 13. М.; Л.: Изд-во АН СССР, 1948 / Плантариум: Oxytropis lehmannii Bunge.',
    },
    {
        match: /флора западной сибири.*oxytropis.*alpestris|plantarium.*oxytropis.*alpestris/i,
        url: 'assets/books/Kryl.Oxytropis.pdf',
        citation: 'Крылов П. Н. Oxytropis alpestris Schischk. // Флора Западной Сибири. Вып. 7. Томск, 1933 / Шишкин Б. К. Систематические заметки по материалам Гербария им. П. Н. Крылова при Томском университете. 1932. № 7–8. С. 4–5 / Плантариум: Oxytropis alpestris Schischk.',
    },
    {
        match: /определитель растений средней азии.*oxytropis.*vvedenskyi|plantarium.*oxytropis.*vvedenskyi/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+vvedenskyi',
        citation: 'Филимонова З. Н. Oxytropis vvedenskyi Filim. // Ботанические материалы Гербария Института ботаники АН УзССР. Вып. 20. Ташкент: Фан, 1982. С. 43 / Определитель растений Средней Азии / Плантариум: Oxytropis vvedenskyi Filim. [1.2.4, 1.2.5].',
    },
    {
        match: /ботанический журнал.*oxytropis.*wologdensis|plantarium.*oxytropis.*wologdensis/i,
        url: 'https://www.plantarium.ru/page/view/item/49307.html',
        citation: 'Князев М. С. Заметки по систематике и хорологии видов рода Oxytropis (Fabaceae) на Урале. V // Ботанический журнал. 2005. Т. 90, № 3. С. 419 / Плантариум: Oxytropis wologdensis Knjaz. [3.2.1]',
    },
    {
        match: /ботанический журнал.*oxytropis.*fragilifolia|powo.*oxytropis.*fragilifolia/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511469-1',
        citation: 'Улзийхутаг Н. Новые виды рода Oxytropis DC. (Fabaceae) из Монголии // Ботанический журнал. 1979. Т. 64, № 9. С. 1234 / POWO (Plants of the World Online) [3.3.1].',
    },
    {
        match: /turczaninowia.*oxytropis.*heterophylla/i,
        url: `./assets/books/oxytropis-heterophylla.pdf`,
        citation: 'Антонюк Е. В., Косачев П. А., Смирнов С. В. Oxytropis heterophylla Bunge (Fabaceae) — новый вид для флоры России // Turczaninowia. 2019. Т. 22, № 2. С. 181–186. DOI: 10.14258/turczaninowia.22.2.14',
    },
    {
        match: /определитель.*монголии.*oxytropis.*viridiflava/i,
        url: `./assets/books/grubov-1982-mongolia.pdf`,
        citation: 'Грубов В. И. Определитель сосудистых растений Монголии (с атласом). Л.: Наука, 1982. С. 166.',
    },
    {
        match: /арктическая.*флора.*ссср.*oxytropis.*uschakovii/i,
        url: `./assets/books/arctic-flora-ussr-9-2.pdf`,
        citation: 'Юрцев Б. А. Род Oxytropis DC. — Остролодочник // Арктическая флора СССР. Вып. IX, ч. 2. Семейство Leguminosae. Л.: Наука, 1986. С. 104, 178.',
    },
    {
        match: /сосудистые.*растения.*дальнего.*востока.*oxytropis.*vassilczenkoi/i,
        url: `./assets/books/vascular-plants-soviet-far-east-4.pdf`,
        citation: 'Павлова Н. С. Род Остролодочник — Oxytropis DC. // Сосудистые растения советского Дальнего Востока. Т. 4. Л.: Наука, 1989. С. 253.',
    },
    {
        match: /флора.*ссср.*oxytropis.*gebleriana/i,
        url: `https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/`,
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. XIII. М.; Л.: Изд-во АН СССР, 1948. С. 79.',
    },
    {
        match: /флора.*кавказа.*oxytropis.*lupinoides/i,
        url: `./assets/books/grossheim-flora-caucasus-5.pdf`,
        citation: 'Гроссгейм А. А. Род Oxytropis DC. — Остролодочник // Флора Кавказа. 2-е изд. Т. 5. М.; Л.: Изд-во АН СССР, 1952. С. 339, 448.',
    },
    {
        match: /флора.*ссср.*oxytropis.*approximata/i,
        url: `https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/`,
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. XIII. М.; Л.: Изд-во АН СССР, 1948. С. 24.',
    },
    {
        match: /флора.*ссср.*oxytropis.*ammophila/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. XIII. М.; Л.: Изд-во АН СССР, 1948. С. 69.',
    },
    {
        match: /флора.*ссср.*oxytropis.*aulieatensis/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. XIII. М.; Л.: Изд-во АН СССР, 1948. С. 87.',
    },
    {
        match: /flora.*of.*china.*oxytropis.*imbricata/i,
        url: 'http://efloras.org',
        citation: 'Zhu X., Welsh S. L., Ohashi H. Oxytropis imbricata Kom. // Flora of China. Vol. 10 (Fabaceae). Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. P. 486.',
    },
    {
        match: /флора.*ссср.*oxytropis.*integripetala/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. XIII. М.; Л.: Изд-во АН СССР, 1948. С. 113.',
    },
    {
        match: /флора.*ссср.*oxytropis.*karataviensis/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. XIII. М.; Л.: Изд-во АН СССР, 1948. С. 86.',
    },
    {
        match: /флора.*ссср.*oxytropis.*todomoshiriensis/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 95.',
    },
    {
        match: /флора.*сибири.*oxytropis.*scheludjakovae/i,
        url: 'http://nskhuman.ru/shipunov/biblbook.php?nbook=12952',
        citation: 'Положий А. В. Oxytropis DC. — Остролодочник // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 113.',
    },
    {
        match: /флора.*ссср.*oxytropis.*saurica/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 83.',
    },
    {
        match: /флора.*ссср.*oxytropis.*gorbunovii/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Борисова А. Г. Oxytropis gorbunovii Boriss. // Труды Таджикской базы АН СССР. 1936. Т. 2. С. 168; Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948.',
    },
    {
        match: /powo.*oxytropis.*hypoglottoides/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511537-1',
        citation: 'Ali S. I. New taxa and combinations in the genus Oxytropis (Leguminosae) from Pakistan // Kew Bulletin. 1973. Vol. 28, № 2. P. 306 / Plants of the World Online (POWO): Oxytropis hypoglottoides (Baker) Ali.',
    },
    {
        match: /флора.*ссср.*oxytropis.*glandulosa/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 224.',
    },
    {
        match: /powo.*oxytropis.*datongensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77157995-1',
        citation: 'Wu Y. H. Oxytropis datongensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Publishing House, 2015. — P. 736 / Plants of the World Online (POWO).',
    },
    {
        match: /powo.*oxytropis.*beringensis|арктическая.*флора.*ссср.*oxytropis.*beringensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:930543-1',
        citation: 'Юрцев Б. А. Род Oxytropis DC. — Остролодочник // Арктическая флора СССР. Вып. IX, ч. 2. Семейство Leguminosae. — Л.: Наука, 1986. — С. 107, 179 / Plants of the World Online (POWO): Oxytropis beringensis Jurtzev.',
    },
    {
        match: /флора.*ссср.*oxytropis.*caespitosula/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Гончаров Н. Ф. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. 1947. Т. 10. С. 86; Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948.',
    },
    {
        match: /powo.*oxytropis.*assiensis|flora.*china.*oxytropis.*assiensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511303-1',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. — 1960. — Т. 20. — С. 246 / Flora of China (eFloras) / Plants of the World Online (POWO): Oxytropis assiensis Vassilcz.',
    },
    {
        match: /флора.*ссср.*oxytropis.*nivea/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 80: Oxytropis nivea Bunge.',
    },
    {
        match: /флора.*ссср.*oxytropis.*eriocarpa|флора.*сибири.*oxytropis.*eriocarpa|oxytropis.*komei/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 176 (Oxytropis eriocarpa Bunge, syn. O. komei Saposhn.) / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 119.',
    },
    {
        match: /флора.*ссср.*oxytropis.*subverticillaris/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 202: Oxytropis subverticillaris C.A.Mey.',
    },
    {
        match: /флора.*ссср.*oxytropis.*alpicola|флора.*сибири.*oxytropis.*alpicola/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 36 / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 83: Oxytropis alpicola Turcz.',
    },
    {
        match: /флора.*ссср.*oxytropis.*katangensis|флора.*сибири.*oxytropis.*katangensis/i,
        url: 'https://phantastike.com',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 99 / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 96: Oxytropis katangensis Basil.',
    },
    {
        match: /phytotaxa.*oxytropis.*ocrensis|flora.*italia.*oxytropis.*ocrensis|powo.*oxytropis.*ocrensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77176616-1',
        citation: 'Conti F., Pennesi R., Uzunov D., Bracchetti L., Bartolucci F. A new species of Oxytropis (Fabaceae) from Central Apennines (Italy) // Phytotaxa. — 2018. — Vol. 336, № 1. — P. 69–81 (p. 77) / Portale della Flora d’Italia / Plants of the World Online (POWO): Oxytropis ocrensis F.Conti & Bartolucci.',
    },
    {
        match: /powo.*oxytropis.*argyroleuca|flora.*turkey.*oxytropis.*argyroleuca/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511298-1',
        citation: 'Bornmüller J. Novitiae florae orientalis. Series II // Repertorium Specierum Novarum Regni Vegetabilis. — 1906. — Vol. 3. — P. 131 / Karaman Erkul S., Aytaç Z. The revision of the genus Oxytropis (Leguminosae) in Turkey // Turkish Journal of Botany. — 2013. — Vol. 37. — P. 24–38 / Plants of the World Online (POWO): Oxytropis argyroleuca Bornm.',
    },
    {
        match: /powo.*oxytropis.*korabensis|euro\+med.*oxytropis.*korabensis|flora.*europaea.*oxytropis.*korabensis/i,
        url: 'https://kew.org',
        citation: 'Kümmerle J. B., Jávorka S. Novitates florae Albanicae // Botanikai Közlemények. — 1920. — Vol. 19. — P. 24 (sub Oxytropis sericea subsp. korabensis) / Hill A. W. Index Kewensis, Suppl. 7. — 1929. — P. 173 / Plants of the World Online (POWO): Oxytropis korabensis (Kümmerle & Jáv.) A.W.Hill.',
    },
    {
        match: /флора.*западной.*сибири.*oxytropis.*ladyginii|крылов.*oxytropis.*ladyginii/i,
        url: 'assets/books/Kryl.Oxytropis.pdf',
        citation: 'Крылов П. Н. Новые виды растений из Томской губернии // Труды Императорского С.-Петербургского ботанического сада. — 1903. — Т. 21, вып. 1. — С. 5; Крылов П. Н. Род Oxytropis DC. // Флора Западной Сибири. Вып. 7. — Томск: Изд-во Том. ун-та, 1933. — С. 1713–1766: Oxytropis ladyginii Krylov.',
    },
    {
        match: /ботанические.*материалы.*oxytropis.*rhodontha|флора.*таджикской.*ссср.*oxytropis.*rhodontha|powo.*oxytropis.*rhodontha/i,
        url: 'https://kew.org',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. // Ботанические материалы Гербария Ботанического института им. В. Л. Комарова АН СССР. — 1960. — Т. 20. — С. 244 / Абдусалямова Л. Н. Oxytropis DC. — Остролодочник // Флора Таджикской ССР. Т. 5. — Л.: Наука, 1978. — С. 426–496 / Plants of the World Online (POWO): Oxytropis rhodontha Vassilcz.',
    },
    {
        match: /флора.*ссср.*oxytropis.*itoana|сосудистые.*растения.*дальнего.*востока.*oxytropis.*itoana/i,
        url: 'https://phantastike.com',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 1–229 / Павлова Н. С. Род Остролодочник — Oxytropis DC. // Сосудистые растения советского Дальнего Востока. Т. 4 / отв. ред. С. С. Харкевич. — Л.: Наука, 1989. — С. 239–266: Oxytropis itoana Tatew.',
    },
    {
        match: /flora.*china.*oxytropis.*maqinensis|efloras.*oxytropis.*maqinensis|powo.*oxytropis.*maqinensis/i,
        url: 'https://efloras.org/florataxon.aspx?flora_id=2&taxon_id=250094227',
        citation: 'Wu Y. H. New taxa of Oxytropis from Qinghai // Acta Botanica Yunnanica. — 1996. — Vol. 18, № 1. — P. 43 / Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis maqinensis Y.H.Wu.',
    },
    {
        match: /флора.*сибири.*oxytropis.*subnutans|plantarium.*oxytropis.*subnutans|wfo.*oxytropis.*subnutans/i,
        url: 'http://nskhuman.ru',
        citation: 'Юрцев Б. А. Флора Сунтар-Хаята: Проблемы истории высокогорных ландшафтов Северо-Востока Сибири. — Л.: Наука, 1968. — С. 71 / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 92 / Плантариум: Oxytropis subnutans (Jurtzev) Jurtzev.',
    },
    {
        match: /флора.*западной.*сибири.*oxytropis.*rhynchophysa|крылов.*oxytropis.*rhynchophysa|флора.*ссср.*oxytropis.*rhynchophysa/i,
        url: 'assets/books/Kryl.Oxytropis.pdf',
        citation: 'Крылов П. Н. Род Oxytropis DC. // Флора Западной Сибири. Вып. 7. — Томск: Изд-во Том. ун-та, 1933. — С. 1762–1763 / Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 203: Oxytropis rhynchophysa Schrenk [1.2.1, 1.2.2].',
    },
    {
        match: /флора.*сибири.*oxytropis.*jurtzevii|oxytropis.*kodarensis/i,
        url: 'http://nskhuman.ru',
        citation: 'Положий А. В. Oxytropis DC. — Остролодочник // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 86 (sub Oxytropis kodarensis Jurtzev & Malyschev) / Малышев Л. И. Разнообразие рода Остролодка (Oxytropis) в Азиатской России // Turczaninowia. — 2008. — Т. 11, № 3. — С. 5–141 (Oxytropis jurtzevii Malyschev, nom. nov.).',
    },
    {
        match: /флора.*ссср.*oxytropis.*talgarica|plantarium.*oxytropis.*talgarica/i,
        url: 'https://phantastike.com',
        citation: 'Попов М. Г. Oxytropis talgarica Popov // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 101, 546: Oxytropis talgarica Popov.',
    },
    {
        match: /флора.*ссср.*oxytropis.*longibracteata|флора.*сибири.*oxytropis.*longibracteata/i,
        url: 'https://phantastike.com',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 35 / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 83: Oxytropis longibracteata Kar. & Kir. [1.2.2, 1.3.1]',
    },
    {
        match: /флора.*ссср.*oxytropis.*atbaschi|plantarium.*oxytropis.*atbaschi/i,
        url: 'https://phantastike.com',
        citation: 'Сапожников В. В. Новые виды из Туркестана // Ботанические материалы Гербария Главного ботанического сада РСФСР. — 1923. — Т. 4, вып. 17–18. — С. 131 / Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 1–229: Oxytropis atbaschi Saposhn.',
    },
    {
        match: /флора.*армении.*oxytropis.*armeniaca|powo.*oxytropis.*armeniaca|euro\+med.*oxytropis.*armeniaca/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511300-1',
        citation: 'Сосновский Д. И., Мулкиджанян Я. И. Oxytropis armeniaca Sosn. ex Mulk. // Флора Армении / под ред. А. Л. Тахтаджяна. — Ереван: Изд-во АН АрмССР, 1962. — Т. 4. — С. 217 / Plants of the World Online (POWO): Oxytropis armeniaca Sosn. ex Mulk.',
    },
    {
        match: /feddes.*repertorium.*oxytropis.*sutakensis|powo.*oxytropis.*sutakensis/i,
        url: 'https://kew.org',
        citation: 'Maassoumi A. A. A new species and some additions to the genus Oxytropis DC. (Fabaceae) from Iran // Feddes Repertorium. — 2018. — Vol. 129, № 1. — P. 3–8 / Plants of the World Online (POWO): Oxytropis sutakensis Maassoumi [1.2.1, 1.2.5].',
    },
    {
        match: /flora.*china.*oxytropis.*sacciformis|powo.*oxytropis.*sacciformis|oxytropis.*lavrenkoi/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:900448-1',
        citation: 'Fu H. C. Oxytropis sect. Mongolia H.C.Fu // Acta Phytotaxonomica Sinica. — 1982. — Vol. 20, № 3. — P. 311; Flora Intramongolica. Vol. 3. — 1982 / Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. — P. 460 / Plants of the World Online (POWO): Oxytropis sacciformis H.C.Fu.',
    },
    {
        match: /flora.*china.*oxytropis.*pusilla|efloras.*oxytropis.*pusilla|powo.*oxytropis.*pusilla/i,
        url: 'https://kew.org',
        citation: 'Bunge A. Generis Oxytropis DC. species // Mémoires de l’Académie Impériale des Sciences de Saint-Pétersbourg, Sér. 7. — 1874. — T. 22, № 1. — P. 27 / Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis pusilla Bunge.',
    },
    {
        match: /флора.*ссср.*oxytropis.*hystrix|флора.*сибири.*oxytropis.*hystrix/i,
        url: 'https://phantastike.com',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 221 / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 147: Oxytropis hystrix Schrenk.',
    },
    {
        match: /флора.*ссср.*oxytropis.*maidantalensis|plantarium.*oxytropis.*maidantalensis/i,
        url: 'https://phantastike.com',
        citation: 'Федченко Б. А. Новые виды туркестанской флоры // Труды Императорского С.-Петербургского ботанического сада. — 1905. — Т. 24. — С. 339 / Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 224: Oxytropis maidantalensis B.Fedtsch.',
    },
    {
        match: /флора.*ссср.*oxytropis.*subcapitata|plantarium.*oxytropis.*subcapitata/i,
        url: 'https://phantastike.com',
        citation: 'Гончаров Н. Ф. Oxytropis subcapitata Gontsch. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 108, 548: Oxytropis subcapitata Gontsch.',
    },
    {
        match: /определитель.*растений.*средней.*азии.*oxytropis.*schachimardanica|plantarium.*oxytropis.*schachimardanica|powo.*oxytropis.*schachimardanica/i,
        url: 'https://plantarium.ru',
        citation: 'Филимонова З. Н. Oxytropis schachimardanica Filim. // Определитель растений Средней Азии: Критический конспект флоры. — Ташкент: Фан, 1983. — Т. 7. — С. 379 / Плантариум: Oxytropis schachimardanica Filim.',
    },
    {
        match: /флора.*ссср.*oxytropis.*susamyrensis|plantarium.*oxytropis.*susamyrensis/i,
        url: 'https://phantastike.com',
        citation: 'Федченко Б. А. Новые виды туркестанской флоры // Труды Императорского С.-Петербургского ботанического сада. — 1905. — Т. 24. — С. 339 / Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 1–229: Oxytropis susamyrensis B.Fedtsch.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*qaidamensis|powo.*oxytropis.*qaidamensis/i,
        url: 'https://kew.org',
        citation: 'Wu Y. H. Oxytropis qaidamensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Publishing House, 2015. — P. 728 / Plants of the World Online (POWO): Oxytropis qaidamensis Y.H.Wu.',
    },
    {
        match: /flora.*north.*america.*oxytropis.*kokrinensis|usda.*oxytropis.*kokrinensis|powo.*oxytropis.*kokrinensis/i,
        url: 'https://plants.sc.egov.usda.gov/plant-profile/OXKO2',
        citation: 'Porsild A. E. Contributions to the flora of Alaska // Rhodora. — 1939. — Vol. 41, № 486. — P. 251 / Welsh S. L. Oxytropis kokrinensis A.E.Porsild // Flora of North America North of Mexico. Vol. 11: Magnoliophyta: Fabaceae, parts 1+2. — New York; Oxford: Oxford University Press, 2023 / USDA Plants Database.',
    },
    {
        match: /флора.*ссср.*oxytropis.*karjaginii|plantarium.*oxytropis.*karjaginii|powo.*oxytropis.*karjaginii/i,
        url: 'https://phantastike.com',
        citation: 'Гроссгейм А. А. Новые виды флоры Закавказья // Труды Азербайджанского отделения Закавказского филиала АН СССР. Сектор ботаники. — 1933. — Т. 1. — С. 54 / Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 44: Oxytropis karjaginii Grossh. [1.3.1].',
    },
    {
        match: /flora.*china.*oxytropis.*pseudohirsuta|efloras.*oxytropis.*pseudohirsuta|powo.*oxytropis.*pseudohirsuta/i,
        url: 'http://efloras.org/florataxon.aspx?flora_id=2&taxon_id=250094239',
        citation: 'Wang Q., Yang C. Y. A new species of the genus Oxytropis from Xinjiang, China // Acta Phytotaxonomica Sinica. — 2001. — Vol. 39, № 2. — P. 151–153 / Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis pseudohirsuta Q.Wang & Chang Y.Yang.',
    },
    {
        match: /flora.*west.*pakistan.*oxytropis.*birirensis|flora.*iranica.*oxytropis.*birirensis|powo.*oxytropis.*birirensis/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511329-1',
        citation: 'Ali S. I. New taxa and combinations in the genus Oxytropis (Leguminosae) from Pakistan // Kew Bulletin. — 1973. — Vol. 28, № 2. — P. 306 / Ali S. I. Papilionaceae // Flora of West Pakistan. № 100. — Karachi, 1977 / Plants of the World Online (POWO): Oxytropis birirensis Ali.',
    },
    {
        match: /флора.*ссср.*oxytropis.*szovitsii|powo.*oxytropis.*szovitsii/i,
        url: 'https://phantastike.com',
        citation: 'Boissier E., Buhse F. Aufzählung der auf einer Reise durch Transkaukasien und Persien gesammelten Pflanzen // Nouveaux Mémoires de la Société Impériale des Naturalistes de Moscou. — 1860. — T. 12. — P. 57 / Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 103: Oxytropis szovitsii Boiss. & Buhse.',
    },
    {
        match: /japanese.*botany.*oxytropis.*zemuensis|powo.*oxytropis.*zemuensis|astragalus.*zemuensis/i,
        url: 'https://kew.org',
        citation: 'Smith W. W. Some additions to the flora of the Eastern Himalaya // Records of the Botanical Survey of India. — 1911. — Vol. 4, № 5. — P. 185 (sub Astragalus zemuensis) / Chaudhary L. B. Astragalus zemuensis W.W.Smith (Fabaceae) belongs to Oxytropis DC. // Journal of Japanese Botany. — 2006. — Vol. 81, № 5. — P. 278–281 / Plants of the World Online (POWO): Oxytropis zemuensis (W.W.Sm.) L.B.Chaudhary.',
    },
    {
        match: /flora.*china.*oxytropis.*brevipedunculata|efloras.*oxytropis.*brevipedunculata|powo.*oxytropis.*brevipedunculata/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:511344-1',
        citation: 'Li P. C. New taxa of Oxytropis DC. from Xizang // Acta Phytotaxonomica Sinica. — 1980. — Vol. 18, № 3. — P. 370 / Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis DC. // Flora of China. Vol. 10 (Fabaceae). — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010 / Plants of the World Online (POWO): Oxytropis brevipedunculata P.C.Li.',
    },
    {
        match: /флора.*ссср.*oxytropis.*litwinowii|plantarium.*oxytropis.*litwinowii|powo.*oxytropis.*litwinowii/i,
        url: 'https://phantastike.com',
        citation: 'Федченко Б. А. Новые виды туркестанской флоры // Труды Императорского С.-Петербургского ботанического сада. — 1905. — Т. 24. — С. 185, 338 / Васильченко И. Т., Федченко Б. А. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 109: Oxytropis litwinowii B.Fedtsch. [1.3.2].',
    },
    {
        match: /флора.*ссср.*oxytropis.*sulphurea|флора.*сибири.*oxytropis.*sulphurea/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Род 810. Остролодочник — Oxytropis DC. // Флора СССР / гл. ред. акад. В. Л. Комаров; ред. тома Б. К. Шишкин, Е. Г. Бобров. — М.; Л.: Изд-во АН СССР, 1948. — Т. 13. — С. 33 / Положий А. В. Oxytropis DC. // Флора Сибири. Т. 9: Fabaceae (Leguminosae). — Новосибирск: Наука, 1994. — С. 81: Oxytropis sulphurea (Fisch. ex DC.) Ledeb.',
    },
    {
        match: /арктическая.*флора.*ссср.*oxytropis.*kateninii|plantarium.*oxytropis.*kateninii|powo.*oxytropis.*kateninii/i,
        url: './assets/books/arctic-flora-ussr-9-2.pdf',
        citation: 'Юрцев Б. А. Род Oxytropis DC. — Остролодочник // Арктическая флора СССР. Вып. IX, ч. 2. Семейство Leguminosae. — Л.: Наука, 1986. — С. 95, 175.',
    },
    {
        match: /новости.*систематики.*oxytropis.*kukkonenii|flora.*iranica.*oxytropis.*kukkonenii|powo.*oxytropis.*kukkonenii/i,
        url: 'https://kew.org',
        citation: 'Васильченко И. Т. Новые виды рода Oxytropis DC. из Афганистана // Новости систематики высших растений. — 1980. — Т. 17. — С. 191 / Rechinger K. H. (ed.). Flora Iranica. № 157: Papilionaceae II. — Graz: Akademische Druck- u. Verlagsanstalt, 1984 / Plants of the World Online (POWO): Oxytropis kukkonenii Vassilcz.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*zadoiensis|powo.*oxytropis.*zadoiensis|77157979-1/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77157979-1',
        citation: 'Wu Y. H. Oxytropis zadoiensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Press, 2015. — P. 732.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*zaquensis|powo.*oxytropis.*zaquensis|77157980-1/i,
        url: 'https://kew.org',
        citation: 'Wu Y. H. Oxytropis zaquensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Press, 2015. — P. 734.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*xidatanensis|powo.*oxytropis.*xidatanensis|77157977-1/i,
        url: 'https://kew.org',
        citation: 'Wu Y. H. Oxytropis xidatanensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Press, 2015. — P. 730.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*huashixiaensis|powo.*oxytropis.*huashixiaensis|77157978-1/i,
        url: 'https://kew.org',
        citation: 'Wu Y. H. Oxytropis huashixiaensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Press, 2015. — P. 731.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*(huashixiaensis|maduoensis)|powo.*oxytropis.*(huashixiaensis|maduoensis)|77157978-1/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77157978-1/general-information',
        citation: 'Wu Y. H. Oxytropis huashixiaensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Press, 2015. — P. 731.',
    },
    {
        match: /flora.*kunlunica.*oxytropis.*(huashixiaensis|maduoensis)|powo.*oxytropis.*(huashixiaensis|maduoensis)|77157978-1/i,
        url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77157978-1/general-information',
        citation: 'Wu Y. H. Oxytropis huashixiaensis Y.H.Wu // Flora Kunlunica. Vol. 2. — Chongqing: Chongqing Press, 2015. — P. 731.',
    },
    {
        match: /j.*jap.*bot.*oxytropis.*wutaiensis|powo.*oxytropis.*wutaiensis|511995-1/i,
        url: 'https://kew.org',
        citation: 'Tatewaki M., Hurusawa I. Oxytropis wutaiensis Tatew. & Hurus. // Journal of Japanese Botany. Vol. 26, No. 3. — Tokyo, 1951. — P. 81.',
    },
    {
        match: /floranorthamerica\.org.*oxytropis.*(borealis|viscida)|powo.*oxytropis.*(viscida|borealis.*viscida)|179706-2/i,
        url: 'https://floranorthamerica.org/Oxytropis_borealis_var._viscida',
        citation: 'Welsh S. L. Oxytropis borealis var. viscida (Nutt.) S.L.Welsh // Flora of North America North of Mexico. Vol. 11. — New York: Oxford University Press, 2023.',
    },
    {
        match: /арктическая флора ссср|powo.*oxytropis.*schmorgunoviae|herbarium\.ibpn\.ru.*26705|313777-2/i,
        url: `${import.meta.env.BASE_URL}assets/books/arkt_flora_sssr1986_vol_9.pdf`,
        citation: 'Юрцев Б. А. Oxytropis schmorgunoviae Jurtzev // Арктическая флора СССР. Вып. 9, ч. 2. Семейство Leguminosae / под ред. Б. А. Юрцева. — Л.: Наука, 1986. — С. 178.',
    },
    {
        match: /karaman.*ayta[cç].*2013|turkish journal of botany.*1699|powo.*oxytropis.*kotschyana|511595-1/i,
        url: 'https://journals.tubitak.gov.tr/cgi/viewcontent.cgi?article=1699&context=botany',
        citation: 'Karaman Erkul S., Aytaç Z. The revision of the genus Oxytropis (Leguminosae) in Turkey // Turkish Journal of Botany. — 2013. — Vol. 37, № 1. — P. 24–38.',
    },
    {
        match: /flora of china.*oxytropis.*moellendorffii|efloras\.org.*200012258|powo.*oxytropis.*moellendorffii|511711-1/i,
        url: 'https://efloras.org/florataxon.aspx?flora_id=2&taxon_id=200012258',
        citation: 'Zhu X. Y., Welsh S. L., Ohashi H. Oxytropis moellendorffii Bunge ex Maxim. // Flora of China. Vol. 10 (Fabaceae) / ed. by Z. Y. Wu, P. H. Raven, D. Y. Hong. — Beijing: Science Press; St. Louis: Missouri Botanical Garden Press, 2010. — P. 488.',
    },
    {
        match: /флора сибири.*oxytropis.*heterotricha|plantarium.*oxytropis\+heterotricha|powo.*oxytropis.*heterotricha|511535-1/i,
        url: 'https://www.plantarium.ru/ref/Oxytropis+heterotricha',
        citation: 'Положий А. В. Oxytropis heterotricha Turcz. // Флора Сибири. Т. 9: Fabaceae (Leguminosae) / под ред. А. В. Положий, Л. И. Малышева. — Новосибирск: Наука, 1994. — С. 119.',
    },
    {
        match: /флора ссср.*oxytropis.*echidna|powo.*oxytropis.*echidna|511442-1/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Гончаров Н. Ф., Васильченко И. Т. Oxytropis echidna Vved. // Флора СССР. Т. 13 / под ред. Б. К. Шишкина, Е. Г. Боброва. — М.; Л.: Изд-во АН СССР, 1948. — С. 221.',
    },
    {
        match: /флора ссср.*oxytropis.*talassica|plantarium.*oxytropis\+talassica|powo.*oxytropis.*talassica|986908-1/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Гончаров Н. Ф. Oxytropis talassica Gontsch. // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 221.',
    },
    {
        match: /флора ссср.*oxytropis.*niedzweckiana|plantarium.*(26438|oxytropis\+niedzweckiana)|powo.*oxytropis.*niedzweckiana|511735-1/i,
        url: 'https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/',
        citation: 'Васильченко И. Т., Федченко Б. А., Шишкин Б. К. Oxytropis niedzweckiana Popov // Флора СССР. Т. 13. — М.; Л.: Изд-во АН СССР, 1948. — С. 548.',
    },
    {
        match: /сосудистые растения советского дальнего востока.*oxytropis.*kunashiriensis|cyberleninka.*raznoobrazie-roda-ostrolodka|powo.*oxytropis.*kunashiriensis|511603-1/i,
        url: `${import.meta.env.BASE_URL}assets/books/Sovet-far-east-1989.pdf`,
        citation: 'Павлова Н. С. Oxytropis kunashiriensis Kitam. // Сосудистые растения советского Дальнего Востока. Т. 4 / отв. ред. С. С. Харкевич. — Л.: Наука, 1989. — С. 238.',
    },


]
export function resolveBookSource(sourceLabel, speciesName = '') {
    const haystack = [sourceLabel, speciesName].filter(Boolean).join(' ');
    if (!haystack.trim()) return null;

    let best = null;
    let bestScore = -1;

    for (const item of BOOK_FILES_MAP) {
        if (!item.url) continue;

        const match = haystack.match(item.match);
        if (!match) continue;

        let score = match[0].length;

        // Видовое правило важнее общего источника
        if (/oxytropis/i.test(item.match.source)) score += 20;

        // Если вид явно участвует в совпадении — приоритет выше
        if (speciesName && item.match.test(`${sourceLabel} ${speciesName}`)) {
            score += 100;
        }

        if (score > bestScore) {
            best = item;
            bestScore = score;
        }
    }

    if (!best) return null;

    return {
        url: best.url,
        fallbackUrl: best.fallbackUrl || '',
        citation: best.citation,
    };
}
