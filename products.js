
const initialProducts = {
  categories: [
    {
      name: "Popular",
      products: [
        {
          id: 1,
          name: "Fresh Pumpkin",
          price: 150,
          subtitle: "Winter discount • 100% natural • Halal",
          info: "A pumpkin is a cultivated winter squash in the genus Cucurbita. The term is most commonly applied to round, orange-colored squash varieties, but does not possess a scientific definition. It may be used in reference to many different squashes of varied appearance and belonging to multiple species in the Cucurbita genus.",
          image: "https://images.unsplash.com/photo-1643926309927-1f0fd93c1ac5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1132"
        },
        {
          id: 2,
          name: "Imported Mango",
          price: 350,
          subtitle: "Tropical Taste • Fast Delivery • Halal",
          info: "Mangoes are juicy stone fruit (drupe) from numerous species of tropical trees belonging to the flowering plant genus Mangifera, cultivated mostly for their edible fruit. The majority of these species are found in nature as wild mangoes. The genus belongs to the cashew family Anacardiaceae. Mangoes are native to South Asia, from where the 'common mango' or 'Indian mango', Mangifera indica, has been distributed worldwide to become one of the most widely cultivated fruits in the tropics.",
          image: "https://i.pinimg.com/originals/8d/71/47/8d7147865dddfc5a04da21f020797fc9.jpg"
        },
        {
          id: 3,
          name: "Lime",
          price: 200,
          info: "Lime is a citrus fruit, typically round, green in color, and contains acidic juice vesicles. There are several species of citrus trees whose fruits are called limes, including the Key lime (Citrus aurantifolia), Persian lime, kaffir lime, and desert lime. Limes are an excellent source of vitamin C and are often used to accent the flavors of foods and beverages.",
          image: "https://images.unsplash.com/photo-1588514206468-9657a68c7b95?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
        },
        {
          id: 4,
          name: "Beef Steak",
          price: 1200,
          info: "Beef steak is a flat cut of beef, usually cut perpendicular to the muscle fibers. Steaks are typically grilled, pan-fried, or broiled. The more tender cuts from the loin and rib are cooked quickly using dry heat, while tougher cuts from the chuck or round are cooked with moist heat or are mechanically tenderized.",
          image: "https://imgproxy.sbermarket.ru/imgproxy/size-680-680/czM6Ly9jb250ZW50LWltYWdlcy1wcm9kL3Byb2R1Y3RzLzc4ODk5NC9vcmlnaW5hbC8xLzIwMjItMDgtMjNUMTQlM0E0NCUzQTU3LjgwMjAwMCUyQjAwJTNBMDAvNzg4OTk0XzEuanBn.jpg"
        },
        {
          id: 5,
          name: "Young Potatoes",
          price: 100,
          info: "Young potatoes, also known as new potatoes, are freshly harvested potatoes with thin, delicate skin and a waxy texture. They are smaller than mature potatoes and have a sweet, creamy flavor. They are excellent for boiling, steaming, or roasting whole with the skin on.",
          image: "https://termoetiketki.com.ua/images/foto-dlye-novostei/foto-novosty-stor-resr/kartoshka/tradeboardarX0Eq_img.jpg"
        },
        {
          id: 6,
          name: "Fresh Strawberries",
          price: 300,
          info: "Strawberries are bright red, juicy, and sweet fruits with tiny seeds on the surface. They belong to the rose family and are rich in vitamin C, manganese, and antioxidants. Strawberries are eaten fresh, used in desserts, jams, and smoothies.",
          image: "https://s.alicdn.com/@sc04/kf/He93b3ed5ac264fda8ae4be4ad760af36T.jpg_720x720q50.jpg"
        },
        {
          id: 7,
          name: "Whole Chicken",
          price: 250,
          info: "A whole chicken is a complete, unprocessed chicken with skin, bones, and all parts intact. It can be roasted, grilled, or used to make soups and broths. It is a versatile protein source rich in lean meat and nutrients.",
          image: "https://upakovkatorg.ru/image/cache/catalog/kategorii/rasxodnye-materialy/polimernye-plenki/termo/termo-plenka-40015-3-500x500.jpg"
        },
        {
          id: 8,
          name: "Natural Yogurt",
          price: 150,
          info: "Natural yogurt is a fermented dairy product made from milk and live bacterial cultures. It has a creamy texture and tangy flavor. It is rich in protein, calcium, and probiotics that support gut health.",
          image: "https://images.unsplash.com/photo-1584278433313-562a1bc0aa6b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1173"
        },
        {
          id: 9,
          name: "Croissant",
          price: 100,
          info: "A croissant is a buttery, flaky, viennoiserie pastry of Austrian origin, named for its crescent shape. It is made from laminated yeast-leavened dough, layered with butter, rolled and folded several times, then shaped into a crescent.",
          image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/-16/550/870/553/151/048/100030683129b0.jpg"
        },
        {
          id: 10,
          name: "Orange Juice",
          price: 180,
          info: "Orange juice is a liquid extract of the orange tree fruit, produced by squeezing or reaming oranges. It is a good source of vitamin C and contains other vitamins, minerals, and antioxidants. It is commonly consumed as a breakfast beverage.",
          image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632/ca50079791901.560dab2756ab1.jpg"
        }
      ]
    },
    {
      name: "Fruits & Vegetables",
      products: [
        {
          id: 11,
          name: "Cherry Tomatoes",
          price: 250,
          info: "Cherry tomatoes are small, round tomatoes about the size of a cherry. They are sweeter than regular tomatoes and come in red, yellow, and orange varieties. They are ideal for salads, snacking, and roasting.",
          image: "https://cdn-ca.dg1.services/6/1/18/cL-69R30l593r471bFFFFFF:rw1200/00320647.jpg"
        },
        {
          id: 12,
          name: "Papaya",
          price: 400,
          info: "Papaya is a tropical fruit with orange flesh and black seeds. It is rich in vitamin C, vitamin A, and digestive enzymes like papain. It has a sweet, musky flavor and is often eaten fresh or in smoothies.",
          image: "https://img.freepik.com/premium-vector/papaya-fresh-sweet-papaya-ripe-fruit-exotic-fruits-papaya-cut-vector-illustration-isolated-white-background_538993-841.jpg"
        },
        {
          id: 13,
          name: "Pineapple",
          price: 500,
          info: "Pineapple is a tropical fruit with a tough, spiky exterior and sweet, juicy yellow flesh. It contains bromelain, an enzyme that aids digestion. It is eaten fresh, canned, or juiced.",
          image: "https://fruitonline.ru/image/cache/catalog/pine_by_air-800x1000.jpg"
        },
        {
          id: 14,
          name: "Bananas",
          price: 150,
          info: "Bananas are elongated, edible fruits produced by several kinds of large herbaceous flowering plants in the genus Musa. They are rich in potassium, vitamin C, and dietary fiber. They are typically eaten raw.",
          image: "https://yandex-images.clstorage.net/d55pgb105/8b0979Rsh4/Na9m0kChRtOGlUA82oadO_iFD9y5y30WwqUJsiaUcnrXpiaQ8jxRt6v3ppwcWptz_ro11DVmtMkbZVYmp0TSIXv7IYYG_wHTg4ELNpackSvtyRKfo9klGvSedZEB81wfq9levLk_C7D4vuyPWDbyZ6i5fdJAQI3eQTlkFagZlU8AonP3WaEq8I-2PQParYAZzN0TzoWBR0rBuG6zOd57KonuVaCKFzyWy7CriUoe4zKevF3GTGiNzEkUdAGMLJB_AZdo8mSnJNOopQcJ_5GxG8zTF92npUNs5oJjmSzORyyv-l-1uh8mscWUpL93PeUQiZFU4GhqvsFMAHgAohiKVC-9d91coD3Tja0qHNWvvBXOxjv9oLFSXseEQZ8R_385mstVnYwXP6TrvqeUSS_ePYueXNNpZabEaiZPO74NrHAgilnlXZwa_YmTIzfNjJA_78w564-FRELumWSeGeBHPJbvUJe6CQOA_KOui0w93RGojn3XRFOAykAQXDSgIp5TD6xUxGa2IdKGqgcT3a2qKfnpLPCGg1d63aRnpivdVASI1nCrtCQhm9upq4x7A-oAtbBd40dqp-FKPGEgpg2dcSicc-ZhszDWhqosLfeOnCfQ3SXWup1FYdyzYrUF_GQlhsp9t4YPNJHngpWHei7eKI2DYdJQSqXzXRhkN5gvoFcFnEPXUIQa6rCuLw7eg6oc2Noo_b63ZFnElVagGd1qDprffra6My6Q8bWSskUA3yK1uUrjXFOW-kEEYx-oMYVhM490-kC2K-6Mkysny6qWGtbBI-Ckl0Vh-JFdsi7ddQ6V_XOksjsIveyMuKlOKOkLqqFi3G5Tsd9dFWYhgwuyWCqoZtJVpjDwuq4IJtODmj_Q_hXeiYt2a96QdqkZ9Hk7ocxyqow_NJ7Ts4aURAfuKaCDX8Bpa4HTWjRdK4gOjloEj0XyQYsP_YuPJjTBkqsfyNkE9KKJe3vEoGehFM8"
        },
        {
          id: 15,
          name: "Oranges",
          price: 200,
          info: "Oranges are citrus fruits known for their juicy, sweet-tart flavor and high vitamin C content. They have a thick, orange peel and are segmented inside. They are eaten fresh, juiced, or used in cooking.",
          image: "https://avatars.mds.yandex.net/i?id=14a68f8b37f4da18dcf1c11c7512ff16fa45c6b4-5131680-images-thumbs&n=13"
        },
        {
          id: 16,
          name: "Cucumbers",
          price: 100,
          info: "Cucumbers are long, green vegetables with high water content. They belong to the gourd family and are eaten raw in salads, pickled, or used in beverages. They are low in calories and hydrating.",
          image: "https://avatars.mds.yandex.net/get-eda/3514991/cbea180676dddee3fad50f7dff9ad916/orig"
        },
        {
          id: 17,
          name: "Carrots",
          price: 80,
          info: "Carrots are root vegetables, usually orange in color, though purple, black, red, white, and yellow cultivars exist. They are rich in beta-carotene, fiber, vitamin K1, and potassium. They are eaten raw, cooked, or juiced.",
          image: "https://avatars.mds.yandex.net/i?id=a818dc954a45b58739de28f2490b5cd5_l-4476638-images-thumbs&n=13"
        },
        {
          id: 18,
          name: "Avocado",
          price: 350,
          info: "Avocado is a bright green fruit with a large pit and creamy flesh. It is rich in healthy fats, fiber, and potassium. It is commonly used in guacamole, salads, and sandwiches.",
          image: "https://avatars.mds.yandex.net/get-eda/2794391/684945f242c93fd48e9523bc31599b87/orig"
        },
        {
          id: 19,
          name: "Broccoli",
          price: 220,
          info: "Broccoli is an edible green plant in the cabbage family whose large flowering head, stalk, and small leaves are eaten as a vegetable. It is high in vitamin C, vitamin K, and fiber. It can be steamed, boiled, or stir-fried.",
          image: "https://avatars.mds.yandex.net/i?id=8907a404b3cd814a860e707ce652045fcfd4dffa-5294137-images-thumbs&n=13"
        },
        {
          id: 20,
          name: "Bell Pepper",
          price: 180,
          info: "Bell peppers are fruits of the Capsicum annuum plant, available in red, yellow, green, and orange varieties. They are sweet, crunchy, and rich in vitamin C. They are used in salads, stir-fries, and stuffed dishes.",
          image: "https://imageproxy.wolt.com/products/08436002170038-8c98f505-ee72-420a-a22e-a00cd3245eef.jpg"
        }
      ]
    },
    {
      name: "Dairy Products",
      products: [
        {
          id: 21,
          name: "Gouda Cheese",
          price: 500,
          info: "Gouda is a mild, yellow cheese originating from the Netherlands. It is made from cow's milk and has a creamy, nutty flavor that becomes more complex with age. It is excellent for melting or eating plain.",
          image: "https://avatars.mds.yandex.net/i?id=c0c7b19600caa586b3478a9330eba10b_sr-4116094-images-thumbs&n=13"
        },
        {
          id: 22,
          name: "Butter",
          price: 300,
          info: "Butter is a dairy product made by churning cream or milk to separate the butterfat. It is used in cooking, baking, and as a spread. It adds rich flavor and moisture to dishes.",
          image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhw7KZGaJXIGznU1d12WG0q4iBXnYiPd6BkQlAnEGnTdMb8kTvgtCFYzM35OI9qC3UZljA43fM919yCRmdcIAqFMxiez_EWS8dokgUukoMt9PqDOnZSe6yWHixATMv7R6kPmIBPe8P1MSsvGbv7UYFyvI7aofgz6-bjw-fRKH_u8KY4sZnwMh_-X04B/s1600/Butter%20Packaging.jpg"
        },
        {
          id: 23,
          name: "Natural Yogurt",
          price: 150,
          info: "Natural yogurt is a fermented dairy product made from milk and live bacterial cultures. It has a creamy texture and tangy flavor. It is rich in protein, calcium, and probiotics that support gut health.",
          image: "https://images.unsplash.com/photo-1584278433313-562a1bc0aa6b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1173"
        },
        {
          id: 24,
          name: "Cottage Cheese",
          price: 200,
          info: "Cottage cheese is a fresh cheese curd product with a mild flavor and a creamy, lumpy texture. It is low in fat and high in protein. It is often eaten plain, with fruit, or in salads.",
          image: "https://media1.thehungryjpeg.com/thumbs2/800_111535_bda3a8fab9aa16f8aafa976162a7fe445b257798_margarine-box-mockup.jpg"
        },
        {
          id: 25,
          name: "Sour Cream",
          price: 180,
          info: "Sour cream is a dairy product obtained by fermenting regular cream with lactic acid bacteria. It has a thick texture and tangy flavor. It is used as a topping for baked potatoes, tacos, and in dips.",
          image: "https://yandex-images.clstorage.net/d55pgb105/8b0979Rsh4/Na9m0kChRtOGlUA82oadO_iFD9y5y30WwqUJ6CWYIH7XrS_A8DpT5K7x9J9OXp4l_u86gTdmsZtMYVAmp0TQLHb8IYAA_wHTg4ELNpackSvtyRKfrIlkEsX8BeMc81IMoMFYoIkZLJrkp6yZSBGDNbqEUpZiZaXPaBFtDKcGtnUgvmDlcb4J-omVLAvWuKoY4e4Y_oGSZl7jpGezKdVJLpjsf5WrLieG14-bv3sfxDOorEPDVGCF22Q5bR6vK6ZhBItl1XCLEv-0kyIo8auQEsTSKfyBnGJNwYBjlQ7vRASN_EOTjTotk-eHgZh1O8sFlY9F4UNNjP1AO14Tqj-qYCq_f_5eoQ3QjJQ7KNSjvQfu7CTyg4lObcaUcqcv6WYCsM17hrgLJ7vRj5iNWxHILqudfsxBQoTOQTRGFowZnVs2qlnaUZYj6I2oHAbQnbQs9s8I2KKDTHvpoGS7BvRDA7jSQ4O0LyKx55GkqUwMwTGuj33gYlKlymwCYBimL45UKIVr-X6wLsm2gicp36SQCObuMs60pllg4KZ3gzXJQDuK71C7qhYCjem8hrJrBsQ2mbFK8X9shf5vO0czrAOzQC6qaNtZgAnrsYc2Ld-kuzbMzQTAnZJQRty4ZZg03kUopM5gmqQKD5Hbl5O4Vy36PZicftlHX7nPeBtFIbsntlcQiFX9dIA52oCwHBHpoLgV5cAy-5WVXW3YkkSgLPhxPbjvbrG4HwyQ56uJuUEa_Qinsn_Tf2WS_nQCdiinO7F_IJZwy0KTDveQgi0V1Z28PPDpDv2bjlZwwrJlmBD8ei-P73Gxtz0Bgu-jr5RcI9cTrJpJ-mB9usFGAlENuyq0QQusR_JbtBzfhZI2C-Ognz3owALYnbFgTu-uVpI2_VE0uMZ9hIMMAIzRp5O3YxzpLqa1TthqX4fdQTphAbwLj0sAqXvwdZM__5G_CQbSgbEv-tEz-IWWcWTErFuCLM0"
        },
        {
          id: 26,
          name: "Whole Milk",
          price: 100,
          info: "Whole milk is cow's milk from which no fat has been removed. It contains about 3.5% fat and is rich in calcium, vitamin D, and protein. It is commonly used in cooking, baking, and drinking.",
          image: "https://i.ytimg.com/vi/-oufNZr992E/maxresdefault.jpg"
        },
        {
          id: 27,
          name: "Kefir",
          price: 120,
          info: "Kefir is a fermented milk drink similar to yogurt, made with kefir grains (a symbiotic culture of bacteria and yeast). It is rich in probiotics, protein, and calcium. It has a tangy, slightly effervescent taste.",
          image: "https://yandex-images.clstorage.net/d55pgb105/8b0979Rsh4/Na9m0kChRtOGlUA82oadO_iFD9y5y30WwqUJ6CXPIS-AqSCR-WsE7P70o5hOXJsk-r08hzBlts8fbwEmp0TTK3H-I4MC_wHTg4ELNpackSvtyRKfrIlkEsX8BeMc81IMoMFYoIkZLJrkp6yZSBGDNbqEUpZiZaXPaBFtDKcGtnUgvmDlcb4J-omVLAvWuKoY4e4Y_oGSZl7jpGezKdVJLpjsf5WrLieG14-bv3sfxDOorEPDVGCF22Q5bR6vK6ZhBItl1XCLEv-0kyIo8auQEsTSKfyBnGJNwYBjlQ7vRASN_EOTjTotk-eHgZh1O8sFlY9F4UNNjP1AO14Tqj-qYCq_f_5eoQ3QjJQ7KNSjvQfu7CTyg4lObcaUcqcv6WYCsM17hrgLJ7vRj5iNWxHILqudfsxBQoTOQTRGFowZnVs2qlnaUZYj6I2oHAbQnbQs9s8I2KKDTHvpoGS7BvRDA7jSQ4O0LyKx55GkqUwMwTGuj33gYlKlymwCYBimL45UKIVr-X6wLsm2gicp36SQCObuMs60pllg4KZ3gzXJQDuK71C7qhYCjem8hrJrBsQ2mbFK8X9shf5vO0czrAOzQC6qaNtZgAnrsYc2Ld-kuzbMzQTAnZJQRty4ZZg03kUopM5gmqQKD5Hbl5O4Vy36PZicftlHX7nPeBtFIbsntlcQiFX9dIA52oCwHBHpoLgV5cAy-5WVXW3YkkSgLPhxPbjvbrG4HwyQ56uJuUEa_Qinsn_Tf2WS_nQCdiinO7F_IJZwy0KTDveQgi0V1Z28PPDpDv2bjlZwwrJlmBD8ei-P73Gxtz0Bgu-jr5RcI9cTrJpJ-mB9usFGAlENuyq0QQusR_JbtBzfhZI2C-Ognz3owALYnbFgTu-uVpI2_VE0uMZ9hIMMAIzRp5O3YxzpLqa1TthqX4fdQTphAbwLj0sAqXvwdZM__5G_CQbSgbEv-tEz-IWWcWTErFuCLM0"
        },
        {
          id: 28,
          name: "Parmesan",
          price: 600,
          info: "Parmesan (Parmigiano-Reggiano) is a hard, granular cheese from Italy, made from cow's milk. It has a sharp, nutty flavor and is aged for at least 12 months. It is grated over pasta, soups, and salads.",
          image: "https://images-foodtech.magnit.ru/mierxevF2TAvi540vbDvl1w4qpmg8xbNn-RA_lHNQQM/rs:fit:1600:1600/plain/s3:/img-dostavka/uf/0c7/0c7796a0625244b73ce19aaaaa9c543a/1d8ff0e8ecd92c97fe030eddf0e989b3.jpeg@webp"
        },
        {
          id: 29,
          name: "Cream Cheese",
          price: 350,
          info: "Cream cheese is a soft, mild-tasting fresh cheese made from milk and cream. It has a smooth, spreadable texture and is used in cheesecakes, dips, frostings, and bagel spreads.",
          image: "https://static.baza.farpost.ru/v/1701272985155_bulletin"
        },
        {
          id: 30,
          name: "Greek Yogurt",
          price: 220,
          info: "Greek yogurt is strained yogurt that has had much of its whey removed, resulting in a thicker, creamier texture. It is high in protein and probiotics. It is used in cooking, dips, and as a healthy snack.",
          image: "https://shop.taanayel-lesfermes.com/wp-content/uploads/2020/05/greek-yogurt-strawberry-low-fat.jpg"
        }
      ]
    },
    {
      name: "Meat, poultry and fish",
      products: [
        {
          id: 31,
          name: "Ground Beef",
          price: 400,
          info: "Ground beef is beef that has been finely chopped with a knife or a meat grinder. It is used in burgers, meatballs, meatloaf, and sauces. It varies in fat content (lean to regular).",
          image: "https://miro.medium.com/v2/resize:fit:1200/1*hHb5XhqkuaJsll8DOcbtkg.jpeg"
        },
        {
          id: 32,
          name: "Salmon Fillet",
          price: 800,
          info: "Salmon fillet is a boneless piece of salmon, rich in omega-3 fatty acids, protein, and vitamin D. It has a rich, buttery flavor and is grilled, baked, or pan-seared.",
          image: "https://main-cdn.sbermegamarket.ru/big2/hlr-system/-10/634/345/778/818/35/100032058479b0.jpg"
        },
        {
          id: 33,
          name: "Pork Loin",
          price: 500,
          info: "Pork loin is a lean cut from the back of the pig. It is tender and flavorful when roasted or grilled. It can be cooked whole or cut into chops.",
          image: "https://i5.walmartimages.com/asr/f84536c7-fefe-4cd2-bb3c-45d889327582_5.6122a19d7c917afb0f09e94c553ee4d9.png"
        },
        {
          id: 34,
          name: "Smoked Sausage",
          price: 350,
          info: "Smoked sausage is a seasoned meat product made from ground meat (usually pork) stuffed into a casing and smoked. It has a rich, smoky flavor and is used in soups, stews, and grilling.",
          image: "https://cdn.metro-cc.ru/ru/ru_pim_393013001001_01.png"
        },
        {
          id: 35,
          name: "Ham",
          price: 300,
          info: "Ham is pork from the hind leg of a pig, cured by wet or dry methods and often smoked. It is eaten cooked or cold in sandwiches, salads, and as a main dish.",
          image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/373/069/031/981/549/100036971093b0.jpg"
        },
        {
          id: 36,
          name: "Whole Chicken",
          price: 250,
          info: "A whole chicken is a complete, unprocessed chicken with skin, bones, and all parts intact. It can be roasted, grilled, or used to make soups and broths. It is a versatile protein source rich in lean meat and nutrients.",
          image: "https://images.unsplash.com/photo-1672787153655-0c19308dcc60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
        },
        {
          id: 37,
          name: "Cod Fish",
          price: 400,
          info: "Cod is a white, mild-flavored fish with flaky flesh. It is low in fat and high in protein. It is commonly used in fish and chips, baked dishes, or soups.",
          image: "https://upakovkatorg.ru/image/cache/catalog/kategorii/upakovka_dly/dlya-ryby/dlya-ryby10-2-500x500.jpg"
        },
        {
          id: 38,
          name: "Bacon",
          price: 450,
          info: "Bacon is a type of salt-cured pork made from various cuts, typically the belly or back. It is fried, grilled, or baked and has a smoky, savory flavor. It is used in breakfast, sandwiches, and as a flavoring.",
          image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/258/923/588/120/161/100063969798b0.jpg"
        },
        {
          id: 39,
          name: "Turkey Breast",
          price: 600,
          info: "Turkey breast is a lean, white meat cut from the turkey. It is high in protein and low in fat. It is roasted, grilled, or used in sandwiches and salads.",
          image: "https://avatars.mds.yandex.net/i?id=a9667ce9cb75980c1073d86655bb2826_l-5288011-images-thumbs&n=13"
        },
        {
          id: 40,
          name: "Lamb Chops",
          price: 900,
          info: "Lamb chops are small, tender cuts of lamb from the rib, loin, or shoulder. They have a rich, gamey flavor and are best grilled or pan-seared. They are a premium meat choice.",
          image: "https://wee-prod-public.s3.eu-central-1.amazonaws.com/6c1b77b2/28d85dd4/b17b3cad/27ce9957/65e21b3d8c4844.65232027.large.png"
        }
      ]
    },
    {
      name: "Bread and pastries",
      products: [
        {
          id: 41,
          name: "Rye Bread",
          price: 80,
          info: "Rye bread is made with rye flour, giving it a darker color and denser texture than wheat bread. It has a slightly sour flavor and is often used for sandwiches or with smoked fish.",
          image: "https://i5.walmartimages.com/asr/d356d321-b9f9-4548-b38a-084783a6a4f8.4f1bf4717599bdba2e2c4ae01d41beaa.jpeg"
        },
        {
          id: 42,
          name: "Croissant",
          price: 100,
          info: "A croissant is a buttery, flaky, viennoiserie pastry of Austrian origin, named for its crescent shape. It is made from laminated yeast-leavened dough, layered with butter, rolled and folded several times, then shaped into a crescent.",
          image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/-16/550/870/553/151/048/100030683129b0.jpg"
        },
        {
          id: 43,
          name: "Bagel",
          price: 50,
          info: "A bagel is a bread roll in the shape of a ring, made from yeasted wheat dough, boiled then baked. It has a chewy texture and is often topped with sesame or poppy seeds. It is commonly eaten with cream cheese.",
          image: "https://roisbros.gr/wp-content/uploads/2019/04/Sandwich-and-Wrapper-boxes-02.jpg"
        },
        {
          id: 44,
          name: "Sweet Bun",
          price: 60,
          info: "A sweet bun is a soft, yeast-leavened bread roll sweetened with sugar and sometimes filled with jam, cream, or raisins. It is a popular breakfast or tea-time treat.",
          image: "https://i.pinimg.com/736x/41/45/ea/4145eac526f45264aad6950239c2b10c.jpg"
        },
        {
          id: 45,
          name: "Fruit Pie",
          price: 150,
          info: "Fruit pie is a dessert consisting of a pastry crust filled with fresh or canned fruit, sugar, and spices. Common fillings include apple, cherry, and blueberry. It is baked until golden.",
          image: "https://ke-images.servicecdn.ru/cj1r0eb95gcoodqlnovg/original.jpg"
        },
        {
          id: 46,
          name: "Baguette",
          price: 120,
          info: "A baguette is a long, thin loaf of French bread with a crisp crust and airy interior. It is made from basic lean dough and is a staple in French cuisine.",
          image: "https://de2wfhoo6xqi5.cloudfront.net/orig/073/d36/f2f81624bf64c2b56f4da65b72e270a285.jpg"
        },
        {
          id: 47,
          name: "Whole Wheat",
          price: 90,
          info: "Whole wheat bread is made from flour that includes the bran, germ, and endosperm of the wheat kernel. It is higher in fiber and nutrients than white bread and has a nutty flavor.",
          image: "https://img.huffingtonpost.com/asset/5b9df62e240000500053caa4.jpeg?ops=scalefit_960_noupscale"
        },
        {
          id: 48,
          name: "Ciabatta",
          price: 110,
          info: "Ciabatta is an Italian white bread made from wheat flour, water, salt, yeast, and olive oil. It has a chewy texture, open crumb, and crisp crust. It is ideal for sandwiches.",
          image: "https://cdn.metro-cc.ru/ru/ru_pim_141194001001_01.png"
        },
        {
          id: 49,
          name: "Muffin",
          price: 80,
          info: "A muffin is a small, dome-shaped quick bread baked in a muffin tin. It can be sweet (with blueberries, chocolate) or savory (with cheese, herbs). It is a popular breakfast item.",
          image: "https://i.pinimg.com/736x/d2/b5/e3/d2b5e3a974086d88d6758f17173389e6.jpg"
        },
        {
          id: 50,
          name: "Donut",
          price: 70,
          info: "A donut is a fried or baked ring-shaped pastry, often glazed, filled with jam or cream, or topped with icing and sprinkles. It is a sweet treat commonly enjoyed with coffee.",
          image: "https://yandex-images.clstorage.net/d55pgb105/8b0979Rsh4/Na9m0kChRtOGlUA82oadO_iFD9y5y30WwqUJtCbKKnSApiHD-GoG4_j-9M5OW55xqexvhjFlsMkYZ1Ymp0TeK3H7IIEE_wHTg4ELNpackSvtyRKfo9klGvSedZEB81wfq9levLk_C7D4vuyPWDbyZ6i5fdJAQI3eQTlkFagZlU8AonP3WaEq8I-2PQParYAZzN0TzoWBR0rBuG6zOd57KonuVaCKFzyWy7CriUoe4zKevF3GTGiNzEkUdAGMLJB_AZdo8mSnJNOopQcJ_5GxG8zTF92npUNs5oJjmSzORyyv-l-1uh8mscWUpL93PeUQiZFU4GhqvsFMAHgAohiKVC-9d91coD3Tja0qHNWvvBXOxjv9oLFSXseEQZ8R_385mstVnYwXP6TrvqeUSS_ePYueXNNpZabEaiZPO74NrHAgilnlXZwa_YmTIzfNjJA_78w564-FRELumWSeGeBHPJbvUJe6CQOA_KOui0w93RGojn3XRFOAykAQXDSgIp5TD6xUxGa2IdKGqgcT3a2qKfnpLPCGg1d63aRnpivdVASI1nCrtCQhm9upq4x7A-oAtbBd40dqp-FKPGEgpg2dcSicc-ZhszDWhqosLfeOnCfQ3SXWup1FYdyzYrUF_GQlhsp9t4YPNJHngpWHei7eKI2DYdJQSqXzXRhkN5gvoFcFnEPXUIQa6rCuLw7eg6oc2Noo_b63ZFnElVagGd1qDprffra6My6Q8bWSskUA3yK1uUrjXFOW-kEEYx-oMYVhM490-kC2K-6Mkysny6qWGtbBI-Ckl0Vh-JFdsi7ddQ6V_XOksjsIveyMuKlOKOkLqqFi3G5Tsd9dFWYhgwuyWCqoZtJVpjDwuq4IJtODmj_Q_hXeiYt2a96QdqkZ9Hk7ocxyqow_NJ7Ts4aURAfuKaCDX8Bpa4HTWjRdK4gOjloEj0XyQYsP_YuPJjTBkqsfyNkE9KKJe3vEoGehFM8"
        }
      ]
    },
    {
      name: "Ready-made food",
      products: [
        {
          id: 51,
          name: "Sandwich",
          price: 200,
          info: "A sandwich is a food item consisting of one or more types of food (such as meat, cheese, vegetables) placed on or between slices of bread. It is a convenient, portable meal.",
          image: "https://domupack.ru/wp-content/uploads/2022/08/ye93gkh0vxdlkv33ie6qpdugoctxpy3t.jpg"
        },
        {
          id: 52,
          name: "Sushi Rolls",
          price: 300,
          info: "Sushi rolls are Japanese dishes made of vinegared rice, seafood (raw or cooked), and vegetables, wrapped in seaweed (nori). They are cut into bite-sized pieces and served with soy sauce.",
          image: "https://tandem-os.ru/wp-content/uploads/2020/11/%D0%B4%D0%BB%D1%8F-%D1%81%D1%83%D1%88%D0%B8-1.png"
        },
        {
          id: 53,
          name: "Caesar Salad",
          price: 250,
          info: "Caesar salad is a green salad of romaine lettuce and croutons dressed with lemon juice, olive oil, egg, Worcestershire sauce, anchovies, garlic, Dijon mustard, Parmesan cheese, and black pepper.",
          image: "https://avatars.mds.yandex.net/get-altay/372953/2a0000015e6156c055f46456d7a08936c114/XXL_height"
        },
        {
          id: 54,
          name: "Boiled Eggs",
          price: 100,
          info: "Boiled eggs are eggs cooked in their shells in boiling water. They can be soft-boiled (runny yolk) or hard-boiled (firm yolk). They are a high-protein snack or ingredient.",
          image: "https://bulkmart.ca/cdn/shop/files/EggSolutions-HardCookedPeeledEggs-12_c0f05ecc-953c-4309-b6e0-fecf7900ef10_512x512.webp?v=1742999202"
        },
        {
          id: 55,
          name: "Roast Duck",
          price: 800,
          info: "Roast duck is duck meat seasoned and cooked in an oven until the skin is crispy and the meat is tender. It has a rich, savory flavor and is often served with fruit-based sauces.",
          image: "https://avatars.mds.yandex.net/i?id=6ceefe3584d4512010a2daa98536de23_l-12153883-images-thumbs&n=13"
        },
        {
          id: 56,
          name: "Mini Pizza",
          price: 400,
          info: "Mini pizza is a small-sized pizza with a thin or thick crust, topped with tomato sauce, cheese, and various toppings like pepperoni, vegetables, or mushrooms. It is a quick snack or party food.",
          image: "https://m.media-amazon.com/images/I/51lkwUF1AuL.jpg"
        },
        {
          id: 57,
          name: "Pasta Salad",
          price: 220,
          info: "Pasta salad is a cold dish made with cooked pasta, vegetables, cheese, and a dressing (often vinaigrette or mayonnaise-based). It is served as a side dish or light meal.",
          image: "https://avatars.mds.yandex.net/i?id=dfda704a376767a6e4aadc3df8f5693a_sr-7546005-images-thumbs&n=13"
        },
        {
          id: 58,
          name: "Grilled Chicken",
          price: 350,
          info: "Grilled chicken is chicken meat cooked on a grill, giving it a smoky flavor and charred exterior. It is marinated with herbs and spices and is a healthy, high-protein dish.",
          image: "https://cdn.metro-cc.ru/ru/ru_pim_357291001001_01.png"
        },
        {
          id: 59,
          name: "Soup",
          price: 180,
          info: "Soup is a liquid food made by combining ingredients such as meat, vegetables, and broth or water. It can be clear, creamy, or chunky and is served hot or cold.",
          image: "https://i.pinimg.com/736x/b7/9c/19/b79c197fc1a5cbb04cb5f656137561c6.jpg"
        },
        {
          id: 60,
          name: "Quiche",
          price: 280,
          info: "Quiche is a savory open-faced pastry crust with a filling of custard, cheese, meat, seafood, or vegetables. It is baked and served warm or at room temperature.",
          image: "https://i.pinimg.com/originals/9e/02/79/9e0279a32521b582bffbbf0d72beb84e.jpg"
        }
      ]
    },
    {
      name: "Confectionery products",
      products: [
        {
          id: 61,
          name: "Dark Chocolate",
          price: 150,
          info: "Dark chocolate is made from cocoa solids, cocoa butter, and sugar with little or no milk. It has a rich, intense flavor and is high in antioxidants. It is eaten as a treat or used in baking.",
          image: "https://i.pinimg.com/736x/c3/a3/9f/c3a39f963ffbdacc15e189e2f1c675d9.jpg"
        },
        {
          id: 62,
          name: "Assorted Candies",
          price: 200,
          info: "Assorted candies are a variety of small, sweet confections including hard candies, gummies, chocolates, and caramels. They come in different flavors and shapes and are enjoyed as snacks.",
          image: "https://i.pinimg.com/originals/a7/6e/5b/a76e5b305b929af5fc206f2ccfc27619.png"
        },
        {
          id: 63,
          name: "Fruit Cake",
          price: 500,
          info: "Fruit cake is a rich, dense cake filled with candied or dried fruits, nuts, and spices. It is often soaked in spirits and aged for weeks. It is a traditional holiday dessert.",
          image: "https://avatars.mds.yandex.net/i?id=4677a61c1454f873bf298e67f4e501a9_l-11501519-images-thumbs&n=13"
        },
        {
          id: 64,
          name: "Cookies",
          price: 100,
          info: "Cookies are small, flat, sweet baked treats made from flour, sugar, butter, and eggs. They come in many varieties like chocolate chip, oatmeal, and sugar cookies.",
          image: "https://i.pinimg.com/originals/a8/71/a1/a871a1d0205f91daf842274ee1651d3f.jpg"
        },
        {
          id: 65,
          name: "Ice Cream",
          price: 250,
          info: "Ice cream is a frozen dessert made from dairy products, sugar, and flavorings. It has a creamy texture and comes in many flavors like vanilla, chocolate, and strawberry.",
          image: "https://mir-cdn.behance.net/v1/rendition/project_modules/fs_webp/5a9f1f16929997.562b345bcd643.jpg"
        },
        {
          id: 66,
          name: "Macarons",
          price: 300,
          info: "Macarons are French meringue-based confections made with egg whites, icing sugar, granulated sugar, almond flour, and food coloring, sandwiched with ganache or buttercream.",
          image: "https://yandex-images.clstorage.net/d55pgb105/8b0979Rsh4/Na9m0kChRtOGlUA82oadO_iFD9y5y30WwqUJ4yWUK37T_ybG8DgHta3295xLXs90--xr1Dwy7MkUYgEmp0TSIXf6I4cE_wHTg4ELNpackSvtyRKfrIlkEsX8BeMc81IMoMFYoIkZLJrkp6yZSBGDNbqEUpZiZaXPaBFtDKcGtnUgvmDlcb4J-omVLAvWuKoY4e4Y_oGSZl7jpGezKdVJLpjsf5WrLieG14-bv3sfxDOorEPDVGCF22Q5bR6vK6ZhBItl1XCLEv-0kyIo8auQEsTSKfyBnGJNwYBjlQ7vRASN_EOTjTotk-eHgZh1O8sFlY9F4UNNjP1AO14Tqj-qYCq_f_5eoQ3QjJQ7KNSjvQfu7CTyg4lObcaUcqcv6WYCsM17hrgLJ7vRj5iNWxHILqudfsxBQoTOQTRGFowZnVs2qlnaUZYj6I2oHAbQnbQs9s8I2KKDTHvpoGS7BvRDA7jSQ4O0LyKx55GkqUwMwTGuj33gYlKlymwCYBimL45UKIVr-X6wLsm2gicp36SQCObuMs60pllg4KZ3gzXJQDuK71C7qhYCjem8hrJrBsQ2mbFK8X9shf5vO0czrAOzQC6qaNtZgAnrsYc2Ld-kuzbMzQTAnZJQRty4ZZg03kUopM5gmqQKD5Hbl5O4Vy36PZicftlHX7nPeBtFIbsntlcQiFX9dIA52oCwHBHpoLgV5cAy-5WVXW3YkkSgLPhxPbjvbrG4HwyQ56uJuUEa_Qinsn_Tf2WS_nQCdiinO7F_IJZwy0KTDveQgi0V1Z28PPDpDv2bjlZwwrJlmBD8ei-P73Gxtz0Bgu-jr5RcI9cTrJpJ-mB9usFGAlENuyq0QQusR_JbtBzfhZI2C-Ognz3owALYnbFgTu-uVpI2_VE0uMZ9hIMMAIzRp5O3YxzpLqa1TthqX4fdQTphAbwLj0sAqXvwdZM__5G_CQbSgbEv-tEz-IWWcWTErFuCLM0"
        },
        {
          id: 67,
          name: "Brownies",
          price: 180,
          info: "Brownies are dense, fudgy or cakey baked desserts made with chocolate, butter, sugar, eggs, and flour. They often include nuts or chocolate chips and are cut into squares.",
          image: "https://i.pinimg.com/736x/f9/c1/fb/f9c1fb4aee915967472190a36f2a62a2.jpg"
        },
        {
          id: 68,
          name: "Marshmallow",
          price: 120,
          info: "Marshmallows are soft, spongy confections made from sugar, water, and gelatin whipped to a squishy consistency. They are toasted over fires or used in hot chocolate and desserts.",
          image: "https://www.deloks.ru/upload/iblock/c28/9wna1w8xtb9zexovrpdssxblyfapbdfr/zefir_zhevatelnyy_tuchki_shtuchki_200_g_1_full.jpg"
        },
        {
          id: 69,
          name: "Tiramisu",
          price: 400,
          info: "Tiramisu is an Italian no-bake dessert made of ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese, flavored with cocoa.",
          image: "https://aigul.ru/assets/images/products/15744/big/375935.jpg"
        },
        {
          id: 70,
          name: "Pudding",
          price: 150,
          info: "Pudding is a sweet or savory dish with a soft, creamy texture. Dessert pudding is made with milk, sugar, and a thickening agent like cornstarch or eggs, flavored with vanilla or chocolate.",
          image: "https://a.allegroimg.com/s1024/0cd017/32155c104377994400a6ad1938de"
        }
      ]
    },
    {
      name: "Grocery Stores",
      products: [
        {
          id: 71,
          name: "Olive Oil",
          price: 450,
          info: "Olive oil is a liquid fat obtained from olives. Extra virgin olive oil is the highest quality, used for dressing salads, drizzling, and low-heat cooking. It is rich in healthy monounsaturated fats.",
          image: "https://i.pinimg.com/originals/1d/40/70/1d4070211e60ae7d016d41897e7a5cb8.jpg"
        },
        {
          id: 72,
          name: "Pasta",
          price: 80,
          info: "Pasta is a staple food of Italian cuisine made from durum wheat flour and water or eggs. It comes in many shapes like spaghetti, penne, and fusilli, and is boiled then served with sauce.",
          image: "https://i.pinimg.com/736x/fe/d2/e3/fed2e3c6c88bbb873a671f7535e5d3aa.jpg"
        },
        {
          id: 73,
          name: "Rice",
          price: 100,
          info: "Rice is a cereal grain, the seed of the grass species Oryza sativa. It is a staple food for a large part of the world's population. Varieties include white, brown, basmati, and jasmine.",
          image: "https://uraeshka.ru/upload/resize_cache/iblock/591/968_503_1/5h2w8c9tw0wltzy1ur4lcrl9vaoxx3hp_preview.jpg"
        },
        {
          id: 74,
          name: "Flour",
          price: 60,
          info: "Flour is a powder made by grinding raw grains, roots, beans, nuts, or seeds. Wheat flour is most common and used in baking bread, cakes, and pastries.",
          image: "https://apkua.com/imgs/board/7/162907-2.jpg"
        },
        {
          id: 75,
          name: "Sugar",
          price: 70,
          info: "Sugar is a sweet, crystalline substance obtained from sugar cane or sugar beets. It is used as a sweetener in food and beverages and in baking.",
          image: "https://i.pinimg.com/736x/e9/c8/c8/e9c8c87324230a14d05385a4df027862.jpg"
        },
        {
          id: 76,
          name: "Salt",
          price: 30,
          info: "Salt is a mineral composed primarily of sodium chloride. It is used as a seasoning and preservative in food. Table salt, sea salt, and kosher salt are common varieties.",
          image: "https://cdn0.youla.io/files/images/720_720_out/62/72/6272de178c170810ad274cb3-1.jpg"
        },
        {
          id: 77,
          name: "Canned Beans",
          price: 120,
          info: "Canned beans are cooked beans preserved in a can with brine or sauce. Varieties include kidney, black, pinto, and chickpeas. They are convenient for quick meals and high in protein and fiber.",
          image: "https://avatars.mds.yandex.net/i?id=cebce4da604827956e89a22193d92236_l-5220621-images-thumbs&n=13"
        },
        {
          id: 78,
          name: "Tomato Sauce",
          price: 90,
          info: "Tomato sauce is a condiment or cooking ingredient made from tomatoes, often with herbs, garlic, and onions. It is used in pasta, pizza, and many other dishes.",
          image: "https://pdbimg.choice.com.au/community-co-a-squeeze-of-tomato-sauce_1.JPG"
        },
        {
          id: 79,
          name: "Honey",
          price: 350,
          info: "Honey is a sweet, viscous food substance made by bees from flower nectar. It is used as a natural sweetener, in tea, baking, and as a spread. It has antibacterial properties.",
          image: "https://i.pinimg.com/736x/ca/92/29/ca92296645fbff09c7186be4cae12515.jpg"
        },
        {
          id: 80,
          name: "Coffee",
          price: 400,
          info: "Coffee is a brewed drink prepared from roasted coffee beans, the seeds of berries from certain Coffea species. It contains caffeine and is enjoyed for its stimulating effect and rich flavor.",
          image: "https://i.pinimg.com/736x/1a/14/aa/1a14aa614afa1d6d6bf3be5aa202aac3.jpg"
        }
      ]
    },
    {
      name: "Water and juices",
      products: [
        {
          id: 81,
          name: "Mineral Water",
          price: 50,
          info: "Mineral water is water from a mineral spring that contains various minerals, such as salts and sulfur compounds. It can be still or sparkling and is often consumed for its purported health benefits.",
          image: "https://avatars.mds.yandex.net/get-eda/13873613/f1b0946a24e42affad7c0cf8d77d975f/orig"
        },
        {
          id: 82,
          name: "Orange Juice",
          price: 180,
          info: "Orange juice is a liquid extract of the orange tree fruit, produced by squeezing or reaming oranges. It is a good source of vitamin C and contains other vitamins, minerals, and antioxidants. It is commonly consumed as a breakfast beverage.",
          image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632/ca50079791901.560dab2756ab1.jpg"
        },
        {
          id: 83,
          name: "Apple Juice",
          price: 160,
          info: "Apple juice is a fruit juice made by the maceration and pressing of apples. It is sweet, refreshing, and contains vitamins and antioxidants. It is often consumed by children and adults alike.",
          image: "https://images.unsplash.com/photo-1626120032630-b51c96a544f5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764"
        },
        {
          id: 84,
          name: "Lemonade",
          price: 120,
          info: "Lemonade is a sweet, tangy beverage made from lemon juice, water, and sugar. It is served cold and is a refreshing drink, especially in summer. Variations include pink lemonade with added fruit.",
          image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/811dba70896833.5bb3072e5a7ae.jpg"
        },
        {
          id: 85,
          name: "Coconut Water",
          price: 250,
          info: "Coconut water is the clear liquid inside young green coconuts. It is naturally hydrating, rich in electrolytes like potassium, and low in calories. It is a popular sports drink alternative.",
          image: "https://avatars.mds.yandex.net/i?id=7d95555ce214109d61333cacf19c1094-5150820-images-thumbs&n=13"
        },
        {
          id: 86,
          name: "Grape Juice",
          price: 200,
          info: "Grape juice is made from pressing grapes and is rich in antioxidants, particularly resveratrol. It comes in red, white, and purple varieties and is consumed for its sweet flavor and health benefits.",
          image: "https://marmeladnitsa.ru/images/detailed/17/76203_500x500.jpg"
        },
        {
          id: 87,
          name: "Sparkling Water",
          price: 80,
          info: "Sparkling water is carbonated water with dissolved carbon dioxide gas, creating bubbles. It is a calorie-free alternative to soda and can be plain or flavored.",
          image: "https://m.media-amazon.com/images/I/71CxdX5geRL._AC_UL960_QL65_.jpg"
        },
        {
          id: 88,
          name: "Pineapple Juice",
          price: 220,
          info: "Pineapple juice is extracted from pineapples and has a sweet-tart flavor. It contains bromelain, which aids digestion, and is high in vitamin C. It is enjoyed fresh or canned.",
          image: "https://i.pinimg.com/originals/b5/0c/eb/b50ceb919a128f24c372b1fb0b559748.jpg"
        },
        {
          id: 89,
          name: "Tomato Juice",
          price: 140,
          info: "Tomato juice is a juice made from tomatoes, often seasoned with salt and spices. It is rich in lycopene, vitamins, and minerals. It is used in cocktails like Bloody Mary or drunk plain.",
          image: "https://image.made-in-china.com/2f0j00EVIWTKOyhefL/High-Quality-1L-Standard-Disposable-Wholesale-Liquid-Packaging-Customized-Packaging-and-Logo-Printing-Aseptic-Cartons-for-Beverage.webp"
        },
        {
          id: 90,
          name: "Energy Drink",
          price: 180,
          info: "Energy drinks are carbonated beverages containing caffeine, taurine, B-vitamins, and sugar or sweeteners. They are designed to boost energy, alertness, and performance.",
          image: "https://sc04.alicdn.com/kf/A085e5c94b24442c791a72e0bf6a010fcE/Red-Bull-Original-/-Blue-/-Silver-/-Red-Edition-Red-Bull.jpg"
        }
      ]
    },
    {
      name: "Dried fruits and nuts",
      products: [
        {
          id: 91,
          name: "Almonds",
          price: 600,
          info: "Almonds are edible seeds of the almond tree, rich in healthy fats, protein, fiber, vitamin E, and magnesium. They are eaten raw, roasted, or used in baking and snacks.",
          image: "https://russupak.ru/netcat_files/62/110/4c48c65d46aff3a7eab94d8e1003.jpg"
        },
        {
          id: 92,
          name: "Walnuts",
          price: 550,
          info: "Walnuts are nutrient-dense nuts from the walnut tree, high in omega-3 fatty acids, antioxidants, and protein. They have a rich, earthy flavor and are used in salads, baking, or eaten as a snack.",
          image: "https://i.pinimg.com/736x/50/cb/07/50cb071eba0b7cbd8f288b9df3a9f3e8.jpg"
        },
        {
          id: 93,
          name: "Cashews",
          price: 700,
          info: "Cashews are kidney-shaped seeds from the cashew tree, creamy in texture with a mild, buttery flavor. They are rich in healthy fats, protein, and minerals like copper and zinc.",
          image: "https://i.ebayimg.com/images/g/OrcAAOSw84Nftpa0/s-l1600.jpg"
        },
        {
          id: 94,
          name: "Raisins",
          price: 250,
          info: "Raisins are dried grapes, sweet and chewy. They are high in sugar, fiber, and iron. They are used in baking, cooking, or eaten as a snack.",
          image: "https://m.media-amazon.com/images/I/71AahDtgm9L._AC_UF894,1000_QL80_.jpg"
        },
        {
          id: 95,
          name: "Dried Apricots",
          price: 400,
          info: "Dried apricots are apricots with the water removed, resulting in a chewy, sweet snack. They are rich in fiber, vitamin A, and potassium.",
          image: "https://3.allegroimg.com/original/033384/c0103bde4afa8c5a78796ceae9f3/MORELE-SUSZONE-NIESIARKOWANE-Naturalne-CIEMNE-1kg"
        },
        {
          id: 96,
          name: "Pistachios",
          price: 800,
          info: "Pistachios are small, green nuts from the pistachio tree, with a slightly sweet, nutty flavor. They are high in protein, fiber, and antioxidants, often eaten roasted and salted.",
          image: "https://cdn1.ozone.ru/s3/multimedia-1-d/7315791745.jpg"
        },
        {
          id: 97,
          name: "Dates",
          price: 350,
          info: "Dates are sweet fruits from the date palm tree, chewy and caramel-like in flavor. They are high in fiber, potassium, and natural sugars, used as a natural sweetener or snack.",
          image: "https://imageproxy.wolt.com/menu/menu-images/63443f39fed9bfd239e9489c/39f0a096-5fe6-11ed-a300-2e73793e6422_______.001.jpeg"
        },
        {
          id: 98,
          name: "Prunes",
          price: 300,
          info: "Prunes are dried plums, known for their laxative effect due to high fiber and sorbitol content. They are sweet, chewy, and rich in vitamins and antioxidants.",
          image: "https://d2lhwe7okuon6r.cloudfront.net/media/productimages/148/19/502419.png"
        },
        {
          id: 99,
          name: "Hazelnuts",
          price: 650,
          info: "Hazelnuts are round nuts from the hazel tree, with a sweet, rich flavor. They are high in healthy fats, vitamin E, and used in chocolates, spreads, and baking.",
          image: "https://biowski.pl/userdata/public/gfx/8bc85fd097199a034c569c59c5b653ae.jpg"
        },
        {
          id: 100,
          name: "Dried Figs",
          price: 450,
          info: "Dried figs are figs with moisture removed, resulting in a sweet, chewy texture. They are high in fiber, calcium, and natural sugars, eaten as a snack or in desserts.",
          image: "https://i.pinimg.com/originals/93/8f/05/938f0534db7c57961d0c8167f626af6a.jpg"
        }
      ]
    },
    {
      name: "Frozen food products",
      products: [
        {
          id: 101,
          name: "Frozen Berries",
          price: 300,
          info: "Frozen berries are fresh berries flash-frozen at peak ripeness to preserve flavor and nutrients. They include strawberries, blueberries, raspberries, and are used in smoothies, baking, or thawed as a snack.",
          image: "https://arosa-market.ru/upload/iblock/e63/e63f77347ee07ebf36683d52d2e16b13.png"
        },
        {
          id: 102,
          name: "Frozen Pizza",
          price: 400,
          info: "Frozen pizza is a pre-made pizza that is frozen for convenience. It includes crust, sauce, cheese, and toppings. It is baked directly from frozen for a quick meal.",
          image: "https://i.pinimg.com/736x/40/79/3e/40793ebbe005c5525147060bedf81250.jpg"
        },
        {
          id: 103,
          name: "Ice Cream",
          price: 250,
          info: "Ice cream is a frozen dessert made from dairy products, sugar, and flavorings. It has a creamy texture and comes in many flavors like vanilla, chocolate, and strawberry.",
          image: "https://i.pinimg.com/736x/ca/22/9c/ca229c0b302b2ef952574457ff0fdde0.jpg"
        },
        {
          id: 104,
          name: "Frozen Vegetables",
          price: 180,
          info: "Frozen vegetables are fresh vegetables blanched and flash-frozen to lock in nutrients and flavor. They include peas, corn, broccoli, and are convenient for quick cooking.",
          image: "https://img.freepik.com/premium-photo/frozen-vegetable-packaging-white-background_875825-22545.jpg"
        },
        {
          id: 105,
          name: "Frozen Fish",
          price: 500,
          info: "Frozen fish is fish that has been cleaned, filleted, and flash-frozen to preserve freshness. It is convenient for storage and retains nutritional value similar to fresh fish.",
          image: "https://static.tildacdn.com/tild3439-3131-4666-b830-613665333136/3lavraki_mikro-Photo.png"
        },
        {
          id: 106,
          name: "Frozen Dumplings",
          price: 220,
          info: "Frozen dumplings are pre-made dough pockets filled with meat, vegetables, or cheese. They are boiled, steamed, or pan-fried and are a quick, comforting meal.",
          image: "https://i.pinimg.com/736x/4e/de/8a/4ede8a85bc75d328ee5916020cc08a8d.jpg"
        },
        {
          id: 107,
          name: "Frozen Fries",
          price: 150,
          info: "Frozen fries are pre-cut potatoes that are par-fried and frozen. They are baked or deep-fried at home for a crispy texture and are a popular side dish.",
          image: "https://sc04.alicdn.com/kf/Acafafb6443954b348e498a45fe863d87x/IQF-Export-Potato-French-Fries-Wholesale-Potatoes-Frozen-French-Fries-3/8.jpeg"
        },
        {
          id: 108,
          name: "Frozen Chicken",
          price: 280,
          info: "Frozen chicken includes cuts like breasts, thighs, or wings that are flash-frozen. It is convenient for long-term storage and used in various recipes after thawing.",
          image: "https://avatars.mds.yandex.net/get-eda/3483997/59131d8e5741f6b3004dbf70d7d26024/orig"
        },
        {
          id: 109,
          name: "Frozen Yogurt",
          price: 200,
          info: "Frozen yogurt is a frozen dessert similar to ice cream but made with yogurt. It has a tangy flavor, lower fat content, and is often served with toppings.",
          image: "https://i.pinimg.com/736x/c5/55/a3/c555a3ff1fe3bb588f580db45a7e5072.jpg"
        },
        {
          id: 110,
          name: "Frozen Fruits",
          price: 320,
          info: "Frozen fruits are whole or sliced fruits flash-frozen at peak ripeness. They include mango, peach, and mixed fruits, used in smoothies, desserts, or thawed eating.",
          image: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_opt_1/ae661633982880.56bf70b3730fd.jpg"
        }
      ]
    },
    {
      name: "For children",
      products: [
        {
          id: 111,
          name: "Baby Formula",
          price: 800,
          info: "Baby formula is a manufactured food designed to substitute for breast milk, containing nutrients like proteins, fats, carbohydrates, vitamins, and minerals essential for infant growth.",
          image: "https://babya-babyb.com/800/600/http/1.bp.blogspot.com/-TBBmKBuHvcg/UnjCtwy6NnI/AAAAAAABAb0/zsfj-v89hqw/s1600/nutrico-01.jpg"
        },
        {
          id: 112,
          name: "Fruit Puree",
          price: 120,
          info: "Fruit puree for babies is smooth, mashed fruit without added sugar or preservatives. It introduces solids to infants and comes in flavors like apple, banana, and pear.",
          image: "https://i2.wp.com/poleznii-site.ru/wp-content/uploads/2019/09/2-5.png"
        },
        {
          id: 113,
          name: "Baby Cereal",
          price: 200,
          info: "Baby cereal is a fortified grain-based food designed for infants, often made from rice, oats, or barley. It provides essential nutrients and is easy to digest as a first solid food.",
          image: "https://i.ebayimg.com/images/g/6dYAAOSwvTpaLXrz/s-l1600.jpg"
        },
        {
          id: 114,
          name: "Yogurt Drink",
          price: 100,
          info: "Yogurt drink for kids is a flavored, drinkable yogurt that provides probiotics, calcium, and protein. It is a convenient snack option for children.",
          image: "https://www.greyb.com/wp-content/uploads/2024/12/AD_4nXdvzmjzMpw4r1EgQ9CLWDkpL6ZTv8fJah9-JT5zqXPbe3x7RnpdHiQ47hOyx-wCchVCbzxQT5w1Y6Ei8ZUazoMfwzi-0XvodmXju8BDyjaD4o1PV_9epsTmMfuNVLc3kZExMtx8erquKqPtUkMKW4O1UcXY.png"
        },
        {
          id: 115,
          name: "Baby Biscuits",
          price: 150,
          info: "Baby biscuits are small, soft cookies designed for infants and toddlers. They are easy to hold and dissolve quickly in the mouth, providing a safe teething snack.",
          image: "https://cdn1.ozone.ru/s3/multimedia-p/6687364489.jpg  "
        },
        {
          id: 116,
          name: "Apple Sauce",
          price: 130,
          info: "Apple sauce is a smooth, sweet puree made from cooked apples. It is often used as a baby food or a healthy snack for kids.",
          image: "https://s3.images-iherb.com/edn/edn00066/y/2.jpg"
        },
        {
          id: 117,
          name: "Kids Juice",
          price: 110,
          info: "Kids juice is a fruit juice formulated for children, often with reduced sugar content and added vitamins. It provides hydration and essential nutrients in a tasty form.",
          image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/d77d9398596173.5edfc99ae167f.jpg"
        },
        {
          id: 118,
          name: "Baby Snacks",
          price: 180,
          info: "Baby snacks are small, nutritious food items designed for infants and toddlers. They include puffs, rice cakes, and fruit bars that are easy to hold and digest.",
          image: "https://i.pinimg.com/originals/c4/c5/83/c4c583f3f158404eb03490b784f8aa7a.jpg"
        },
        {
          id: 119,
          name: "Milk for Kids",
          price: 140,
          info: "Milk for kids is specially formulated milk that provides essential nutrients like calcium, vitamin D, and protein to support growth and development in children.",
          image: "https://p.turbosquid.com/ts-thumb/7I/XMLwAZ/Sa/image1/png/1615465799/1920x1080/fit_q87/16179403fb4c447cb47489de57e3b9a622405b75/image1.jpg"
        },
        {
          id: 120,
          name: "Vitamin Gummies",
          price: 250,
          info: "Vitamin gummies for kids are chewable supplements that provide essential vitamins and minerals in a fun, tasty form. They support overall health and development in children.",
          image: "https://sc04.alicdn.com/kf/Hf3b86d7c65334d24aa88976825ed212a6/252472703/Hf3b86d7c65334d24aa88976825ed212a6.jpg"
        }
      ]
    },
    {
      name: "Beauty, Sports and clothing",
      products: [
        {
          id: 121,
          name: "Hydrating Face Cream",
          price: 180,
          info: "A lightweight, non-greasy moisturizer enriched with hyaluronic acid and aloe vera. Provides 24-hour hydration, soothes dry skin and improves elasticity.",
          image: "https://pcdn.goldapple.ru/p/p/19000005544/imgmain.jpg"
        },
        {
          id: 122,
          name: "Vitamin C Serum",
          price: 320,
          info: "Potent antioxidant serum that brightens skin tone, reduces dark spots, and boosts collagen production. Suitable for all skin types.",
          image: "https://images.herzindagi.info/image/2022/Jul/Plum-15-Vitamin-C.jpg"
        },
        {
          id: 123,
          name: "Exfoliating Scrub",
          price: 140,
          info: "Gentle facial scrub with natural microbeads and fruit enzymes. Removes dead skin cells, unclogs pores, and leaves skin smooth and radiant.",
          image: "https://pcdn.goldapple.ru/p/p/19000201907/web/696d674d61696e5064705f33333765666637366135323934323036626162353439626639383834643139318ddc96e9e0ca132.jpg"
        },
        {
          id: 124,
          name: "Lip Balm SPF 30",
          price: 80,
          info: "Nourishing lip balm with broad-spectrum SPF 30 protection. Prevents chapping, hydrates deeply, and gives a subtle shine.",
          image: "https://media.cnn.com/api/v1/images/stellar/prod/190401121848-3b.jpg?q=w_1110,c_fill"
        },
        {
          id: 125,
          name: "Hair Growth Oil",
          price: 260,
          info: "Blend of castor, argan, and rosemary oils that promotes hair growth, reduces hair fall, and adds natural shine. Suitable for all hair types.",
          image: "https://m.media-amazon.com/images/I/71FnMwKdqlL.jpg"
        },
        {
          id: 126,
          name: "Anti-Aging Eye Cream",
          price: 380,
          info: "Rich eye cream with peptides and retinol. Reduces fine lines, puffiness, and dark circles for a youthful appearance.",
          image: "https://pcdn.goldapple.ru/p/p/19000336396/imgmain_87f885d63b65420cb795b6b4270144df.jpg"
        },
        {
          id: 127,
          name: "Natural Body Lotion",
          price: 170,
          info: "Fast-absorbing lotion with shea butter and vitamin E. Deeply moisturizes, softens skin, and leaves a pleasant fragrance.",
          image: "https://yandex-images.clstorage.net/qP5EN3135/6a07a5bA/XgS__a-2j9VtQWHwctzt9moKgQGS7W8-VHkDDLxKtKEE6RYL0k32IBose4iS3ODvo6nqgRKWYRApCsQIg9XW4bsA2ql68uuVXQHw1OMdycdq2lUxU4hL3hCMI6y5erc3g74RODXr1KINy48N51zFPhItzoekJxVi6zz2qLMUUWQ85ex8n3bvQwygQifBvWyHCDvGcmG_i46i6qFbfK1W9UHuw3unmjcRPTn8PNVt5j80_D_1Z5P0I2oNlhgiVHBm_raPHU00_gLsEBJXsny-NKroRaLSHot-83tQyTyNpAQCrWBIhDnXQs9o_mzXXCV8Bk4_ViUSlyCqP9Z7QWRwhu13T83eB91xzzMC1eBN72Uqqeay489bXeH7gmhN7JQnQ50D-6dqR6JvGR7shs42P1fujzYVEmcwie6UCUCl8uYdNY08DRQuwZ-jgrYwXZ1lS1gH8mOdWL2R2MJ6LPzEZwF8k2vXi-ZRDzotrXbtxx1G_s0W11HHUvgOlXnSZaEl_ITNLg_3blK8M4ImY77MJXkJ5GHBjNlO0KlCKn6dxrYgLsHZVrvGER2Znk-VztdfZk4vpLWCZKF6DTdqM0XCtNyFnR1tVRxQrDICt5J8D9SIuJah4j5pn9OZEmkeD9f0k72ACxealwI8-Fweh5ylHDSsHPQF8gZA6A9X-CGHISScBe89TPX80z4DgLWz_86U-hpnw7Bfu9xTatLbLs61lmLPoznVq5dw7SmcDzc-pE933D90FSM1Y4nvx2vjNQOWHmRc_W4nzAM9YCHm0n-vNukaB6ATn3te0Cvge7x81uXwPkN4Vml0UO0LPuyX_wce9_wtZGVR92LZndYYY4VDtc6Gf95-hC1yv2HBxRLOXbRIO8Vic585jnCZwfu97XRXEMxQa9WqRZI-CE-elBy332duXWSF8hUTG_0GSHKWIpesNT1PbSeeAS2ioYaD3W6HSMgVofGvKw-i-KE7HT9Wo"
        },
        {
          id: 128,
          name: "Clay Face Mask",
          price: 210,
          info: "Detoxifying bentonite clay mask that draws out impurities, tightens pores, and balances oil production. Ideal for oily/combination skin.",
          image: "https://s.alicdn.com/@sc04/kf/A85ce4687382c48afaa289c85ccc4a8f9H/Private-Label-Vegan-Rose-Hyaluronic-Acid-Wash-Off-Pack-Pink-Face-Clay-Mask-Deep-Hydration-Clay-Facial-Mask.jpg_300x300.jpg"
        },
        {
          id: 129,
          name: "Hand Cream",
          price: 95,
          info: "Intensive hand cream with glycerin and chamomile. Repairs dry, cracked hands and forms a protective barrier against environmental stress.",
          image: "https://pcdn.goldapple.ru/p/p/2593800040/imgmain_e1241f5bd95a46f1bf469221eb2d03fc.jpg"
        },
        {
          id: 130,
          name: "Sunscreen SPF 50",
          price: 290,
          info: "Broad-spectrum, water-resistant sunscreen with zinc oxide. Provides high UV protection without white cast; perfect for daily use.",
          image: "https://m.media-amazon.com/images/I/61BwOt5ctjS._AC_UL960_QL65_.jpg"
        }
      ]
    },
    {
      name: "For Sports",
      products: [
        {
          id: 131,
          name: "Protein Whey Powder",
          price: 650,
          info: "High-quality whey protein isolate with 25 g protein per serving. Supports muscle recovery and growth after intense workouts.",
          image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/6d55c214883181.5628a255b39a1.jpg"
        },
        {
          id: 132,
          name: "Resistance Bands Set",
          price: 340,
          info: "Set of 5 latex resistance bands with varying strength levels. Ideal for strength training, stretching, and rehabilitation exercises.",
          image: "https://i.ytimg.com/vi/vtpykkF8Lqs/maxresdefault.jpg"
        },
        {
          id: 133,
          name: "Yoga Mat 6 mm",
          price: 420,
          info: "Non-slip, eco-friendly TPE yoga mat with extra cushioning. Perfect for yoga, pilates, and floor workouts.",
          image: "https://rukminim2.flixcart.com/image/850/1000/k3g73bk0/sport-mat/k/q/p/yoga-mat-ultra-sticky-6mm-extra-thick-exercise-fitness-mat-6-24-original-imafmhfzyfgbpjnm.jpeg?q=90&crop=false"
        },
        {
          id: 134,
          name: "Jump Rope",
          price: 130,
          info: "Adjustable speed jump rope with ball bearings for smooth rotation. Great cardio tool for fat loss and coordination.",
          image: "https://avatars.mds.yandex.net/i?id=94a26bab646c1bf8210dded75b9ab5a6_l-16466495-images-thumbs&n=13"
        },
        {
          id: 135,
          name: "Gym Gloves",
          price: 220,
          info: "Padded weightlifting gloves with wrist support. Prevent blisters and improve grip during heavy lifting.",
          image: "https://m.media-amazon.com/images/I/81Yqr7LbyXL._AC_UF1000,1000_QL80_.jpg"
        },
        {
          id: 136,
          name: "Shaker Bottle 700 ml",
          price: 110,
          info: "Leak-proof shaker with mixing ball. BPA-free, dishwasher safe, perfect for protein shakes and pre-workouts.",
          image: "https://alichecker.info/img/?image=https%3A%2F%2Fae04.alicdn.com%2Fkf%2FHTB1Rai8aEzrK1RjSspmq6AOdFXaK%2F-.jpg_.webp"
        },
        {
          id: 137,
          name: "Fitness Tracker",
          price: 890,
          info: "Water-resistant smart band that tracks steps, heart rate, sleep, and calories. Syncs with smartphone app.",
          image: "https://avatars.mds.yandex.net/i?id=29d2e833db0209fd47454574469ea4f5_l-5314608-images-thumbs&n=13"
        },
        {
          id: 138,
          name: "Foam Roller",
          price: 280,
          info: "High-density foam roller for myofascial release and muscle recovery. Helps relieve soreness and improve flexibility.",
          image: "https://s3.amazonaws.com/images.gearjunkie.com/uploads/2024/02/pro-tec-athletics-contoured-massage-roller.webp"
        },
        {
          id: 139,
          name: "Running Belt",
          price: 160,
          info: "Slim, bounce-free running belt with multiple pockets. Holds phone, keys, and gels securely while jogging.",
          image: "https://m.media-amazon.com/images/I/8134++YB9PL._AC_UL960_QL65_.jpg"
        },
        {
          id: 140,
          name: "Pre-Workout Booster",
          price: 470,
          info: "Caffeine-based pre-workout supplement with beta-alanine and citrulline. Boosts energy, focus, and endurance.",
          image: "https://avatars.mds.yandex.net/get-mpic/7650126/img_id4188427369608754351.jpeg/orig"
        }
      ]
    },
    {
      name: "For Your Home",
      products: [
        {
          id: 141,
          name: "Aromatherapy Diffuser",
          price: 560,
          info: "Ultrasonic essential oil diffuser with 7-color LED lights and auto shut-off. Creates a relaxing atmosphere at home.",
          image: "https://shop.perfume4home.ru/image/cache/catalog/i/fg/oh/6e1dd8aa5c1173d451165c2c9d952e60-1000x1000.jpg"
        },
        {
          id: 142,
          name: "LED Desk Lamp",
          price: 390,
          info: "Touch-control LED lamp with 5 brightness levels and 3 color temperatures. Eye-caring, perfect for reading or working.",
          image: "https://www.silvermedia.ru/upload/resize_cache/iblock/1dc/snjdnmk0aieyqhcr7c3zgsnjgi4ud36k/750_750_1/76cc8495_9919_11e9_b601_2c56dc96104f_3e771c39_c157_11ea_b5b4_2c56dc96104f.jpg"
        },
        {
          id: 143,
          name: "Reusable Storage Bags",
          price: 120,
          info: "Set of 10 silicone food storage bags, BPA-free, freezer & microwave safe. Eco-friendly alternative to plastic bags.",
          image: "https://cdn1.ozone.ru/s3/multimedia-1/6180437437.jpg"
        },
        {
          id: 144,
          name: "Kitchen Scale",
          price: 250,
          info: "Digital kitchen scale with 1 g accuracy, tare function, and stainless steel platform. Ideal for baking and portion control.",
          image: "https://m.media-amazon.com/images/I/61mTk+oOSLL._AC_UF1000,1000_QL80_.jpg"
        },
        {
          id: 145,
          name: "Bamboo Cutting Board",
          price: 310,
          info: "Durable, eco-friendly bamboo cutting board with juice groove. Naturally antibacterial and gentle on knives.",
          image: "https://images.thdstatic.com/productImages/57770c8e-0309-4b6f-baeb-1466f2ad6c4a/svn/wood-classic-cuisine-cutting-boards-hw031017-64_1000.jpg"
        },
        {
          id: 146,
          name: "Vacuum Flask 1 L",
          price: 440,
          info: "Double-wall stainless steel vacuum flask keeps beverages hot for 12 h or cold for 24 h. Leak-proof lid.",
          image: "https://cuty.ru/image/cache/catalog/product/3/mo6373-03-side-800x800.jpg"
        },
        {
          id: 147,
          name: "Plant Pot Set",
          price: 280,
          info: "Set of 3 ceramic plant pots with drainage holes and saucers. Perfect for indoor herbs or succulents.",
          image: "https://i.pinimg.com/736x/61/a9/d6/61a9d674f00ad95601f642ef77e3f010.jpg0"
        },
        {
          id: 148,
          name: "Laundry Basket",
          price: 190,
          info: "Collapsible fabric laundry basket with handles. Lightweight, spacious, and easy to store when not in use.",
          image: "https://cdn1.ozone.ru/s3/multimedia-u/6584810214.jpg"
        },
        {
          id: 149,
          name: "Wall Clock",
          price: 360,
          info: "Silent, non-ticking modern wall clock with large numerals. Runs on a single AA battery, easy to read from afar.",
          image: "https://i.pinimg.com/originals/07/95/0c/07950cbaa8eb5a374c3c8b4fbed039d6.jpg"
        },
        {
          id: 150,
          name: "Microfiber Cleaning Cloths",
          price: 95,
          info: "Pack of 12 ultra-absorbent microfiber cloths. Lint-free, streak-free cleaning for glass, kitchen, and car surfaces.",
          image: "https://bsg-i.nbxc.com/product/f0/2e/aa/200d946041098c82fd51631f78.jpg"
        }
      ]
    },
    {
      name: "Technic",
      products: [
        {
          id: 151,
          name: "Wireless Earbuds",
          price: 980,
          info: "True wireless earbuds with active noise cancellation, 30-hour battery life, and IPX5 water resistance. Crystal-clear sound.",
          image: "https://s.hdnux.com/photos/01/15/36/66/20311448/4/rawImage.jpg"
        },
        {
          id: 152,
          name: "USB-C Hub 7-in-1",
          price: 720,
          info: "Multiport USB-C hub with HDMI 4K, 100 W PD charging, SD/TF card readers, and 3 USB 3.0 ports. Expand any laptop.",
          image: "https://img.joomcdn.net/f08fa943a398a38c34c71c92ec3c89369b4a5715_original.jpeg"
        },
        {
          id: 153,
          name: "Portable SSD 1 TB",
          price: 1450,
          info: "Compact, shock-resistant 1 TB SSD with read/write speeds up to 1050 MB/s. Perfect for backups and media storage.",
          image: "https://img.tehnomaks.ru/img/prod/full/35d4dd84d1c876a57b370f5e14f8555ff7b2f9f5.png"
        },
        {
          id: 154,
          name: "Smart Plug",
          price: 340,
          info: "Wi-Fi enabled smart plug compatible with Alexa & Google Home. Schedule devices, monitor energy usage remotely.",
          image: "https://s.yimg.com/uu/api/res/1.2/kWesJDqojU4gQiDJnsGErg--~B/Zmk9c3RyaW07aD03MjA7dz0xMjgwO2FwcGlkPXl0YWNoeW9u/https://media-mbst-pub-ue1.s3.amazonaws.com/creatr-uploaded-images/2024-07/3e4c2450-444e-11ef-9167-706a149ab79a"
        },
        {
          id: 155,
          name: "Mechanical Keyboard",
          price: 1120,
          info: "RGB backlit mechanical keyboard with blue switches, anti-ghosting, and aluminum frame. Great for gaming & typing.",
          image: "https://bizweb.dktcdn.net/100/318/659/files/161554137436-pic-hd.jpg?v=1571726844083"
        },
        {
          id: 156,
          name: "Webcam 1080p",
          price: 680,
          info: "Full HD webcam with built-in microphone, auto-focus, and privacy shutter. Ideal for video calls and streaming.",
          image: "https://mbuy24.com/products_pic/big/85/2469/3342720-2019105201.jpg"
        },
        {
          id: 157,
          name: "Power Bank 20000 mAh",
          price: 590,
          info: "High-capacity power bank with dual USB-A & USB-C ports, 18 W fast charging, and LED indicator.",
          image: "https://img.gkbcdn.com/s3/p/2016-01-12/original-romoss-sense6-dual-usb-20000mah-power-bank-mobile-power-charger---white-1571994440335.jpg"
        },
        {
          id: 158,
          name: "Bluetooth Speaker",
          price: 780,
          info: "Portable waterproof Bluetooth speaker with 360° sound, 12-hour playtime, and built-in mic for hands-free calls.",
          image: "https://cdn1.ozone.ru/s3/multimedia-8/6471572144.jpg"
        },
        {
          id: 159,
          name: "Laptop Stand",
          price: 420,
          info: "Adjustable aluminum laptop stand with 6 height levels. Improves ergonomics, enhances airflow, and reduces neck strain.",
          image: "https://avatars.mds.yandex.net/i?id=7cba99cd5af0dcc2a012f9b243911fca_l-5904807-images-thumbs&n=13"
        },
        {
          id: 160,
          name: "HDMI Cable 2 m",
          price: 140,
          info: "High-speed HDMI 2.0 cable supporting 4K@60 Hz, HDR, and Ethernet. Gold-plated connectors for reliable signal transmission.",
          image: "https://digitik.ru/upload/iblock/dcb/dcbf17a8d85afa71bc0d772306f8107a.JPG"
        }
      ]
    }
  ]
};

