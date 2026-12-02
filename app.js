const categories = [
  { id: 'frame', name: 'Frame', icon: '⌁', options: [
    { id: 'roscoe', name: 'Trek Roscoe Frame Set', maker: 'TREK', detail: 'Hardtail · 29” trail frame · aluminium', price: 775, image: 'https://media.trekbikes.com/image/upload/c_pad%2Cf_auto%2Cw_690%2Ch_690%2Cq_auto%2Cfl_strip_profile/RoscoeFrameset_22_35870_A_Primary', url: 'https://www.trekbikes.com/gb/en_GB/bikes/mountain-bikes/trail-mountain-bikes/roscoe/roscoe-frame-set/p/35870/' },
    { id: 'remedy', name: 'Trek Remedy AL Frameset', maker: 'TREK', detail: 'Trail · full suspension · 27.5”', price: 2325, image: 'https://media.trekbikes.com/image/upload/w_1200/RemedyAlFrameset_23_38642_A_Primary', url: 'https://www.trekbikes.com/gb/en_GB/bikes/mountain-bikes/trail-mountain-bikes/remedy/remedy-al-frameset/p/5289451/' },
    { id: 'stumpjumper', name: 'Specialized Stumpjumper 15 EVO Alloy', maker: 'SPECIALIZED', detail: 'All-mountain · full suspension · alloy', price: 2249, image: 'https://assets.specialized.com/i/specialized/73326-70_SJ-15-ALLOY-FRM-BRSH-LQDMET-CSTBLU_HERO-PDP?%24scom-pdp-product-image-xl%24=&fmt=webp', url: 'https://www.specialized.com/gb/en/stumpjumper-15-evo-alloy-frameset-fox-float-x-genie-performance/p/4221700' },
    { id: 'session', name: 'Trek Session C 29 Frameset', maker: 'TREK', detail: 'Downhill · full suspension · carbon', price: 4100, image: 'https://media.trekbikes.com/image/upload/c_pad%2Cf_auto%2Cw_690%2Ch_690%2Cq_auto%2Cfl_strip_profile/SessionC29Frameset_21_30283_A_Primary', url: 'https://www.trekbikes.com/gb/en_GB/bikes/mountain-bikes/downhill-mountain-bikes/session/session-c-29-frameset/p/30283/' },
    { id: 'slash', name: 'Trek Slash AL Gen 6 Frame Set', maker: 'TREK', detail: 'Enduro · high pivot · aluminium', price: 2000, image: 'https://media.trekbikes.com/image/upload/c_pad%2Cf_auto%2Cw_690%2Ch_690%2Cq_auto%2Cfl_strip_profile/SlashALFrameset-24-42271-A-Primary', url: 'https://www.trekbikes.com/gb/en_GB/bikes/mountain-bikes/trail-mountain-bikes/slash/f/F341/slash-al-gen-6-frameset/42271/' },
    { id: 'hightower', name: 'Santa Cruz Hightower CC Frame', maker: 'SANTA CRUZ', detail: 'Trail · full suspension · carbon', price: 3599, image: 'https://www.santacruzbicycles.com/cdn/shop/files/MY24_Hightower_CC_SDU_FrameOnly_GlossOceanBlue.png?crop=region&crop_height=3513&crop_left=90&crop_top=386&crop_width=5419&v=1732735024&width=5600', url: 'https://www.santacruzbicycles.com/en-gb/products/hightower-frame-2024' },
    { id: 'megatower', name: 'Santa Cruz Megatower CC Frame', maker: 'SANTA CRUZ', detail: 'Enduro · full suspension · carbon', price: 3699, image: 'https://www.santacruzbicycles.com/cdn/shop/files/MY24_Megatower_CC_FloatX2_FrameOnly_GlossPurple.png?crop=region&crop_height=3513&crop_left=90&crop_top=386&crop_width=5419&v=1732734992&width=5600', url: 'https://www.santacruzbicycles.com/en-gb/products/megatower-frame-2025' },
    { id: 'bronson', name: 'Santa Cruz Bronson CC Frame', maker: 'SANTA CRUZ', detail: 'All-mountain · MX · carbon', price: 3599, image: 'https://www.santacruzbicycles.com/cdn/shop/files/MY25_Bronson_CC_FactoryFLoatX_FrameOnly_TranslucentRootBeer_b5815f4a-98e7-4a0a-a0b8-afa9b52ff04b.png?crop=region&crop_height=3513&crop_left=90&crop_top=386&crop_width=5419&v=1734720403&width=5600', url: 'https://www.santacruzbicycles.com/en-gb/products/bronson-frame-cc' },
    { id: 'tallboy', name: 'Santa Cruz Tallboy CC Frame', maker: 'SANTA CRUZ', detail: 'Short-travel trail · 29” · carbon', price: 3299, image: 'https://www.santacruzbicycles.com/cdn/shop/files/MY27_Tallboy_CC_FrameOnly_GlossCarbon.png?crop=region&crop_height=2008&crop_left=51&crop_top=220&crop_width=3097&v=1778175285&width=3201', url: 'https://www.santacruzbicycles.com/en-gb/products/tallboy-frame-2027' },
    { id: 'v10', name: 'Santa Cruz V10 CC Frame', maker: 'SANTA CRUZ', detail: 'Downhill · full suspension · carbon', price: 3999, image: 'https://www.santacruzbicycles.com/cdn/shop/files/MY27_V10_CC_FactoryDHX2_FrameOnly_GlossLiquidBlue.png?v=1767915021&width=875', url: 'https://www.santacruzbicycles.com/en-gb/products/v-10-frame-2025' },
    { id: 'druid', name: 'Forbidden Druid Framekit', maker: 'FORBIDDEN', detail: 'Trail · high pivot · carbon', price: 2589, image: 'https://eushop.forbiddenbike.com/web/image/product.product/14223/image_1024/%5B000.501.1102%5D%20Druid%20Framekit%20%28S1%2C%20Chocolate%20Starfish%2C%20MX%29?unique=b4e6205', url: 'https://eushop.forbiddenbike.com/en/shop/frames-20/druid-framekit-10926' },
    { id: 'dreadnought', name: 'Forbidden Dreadnought V2 Framekit', maker: 'FORBIDDEN', detail: 'Enduro · high pivot · full suspension', price: 3899, image: 'https://eushop.forbiddenbike.com/web/image/product.product/15356/image_1024/%5B000.701.2001%5D%202026%20Dreadnought%20Framekit%20%28S1%2C%20Soylent%20Green%29?unique=08c2963', url: 'https://eushop.forbiddenbike.com/shop/2026-dreadnought-framekit-11267' },
    { id: 'nomad', name: 'Santa Cruz Nomad 7 CC Frame', maker: 'SANTA CRUZ', detail: 'Enduro · MX · carbon', price: 3499, image: 'https://brink.uk/cdn/shop/files/Santa-Cruz-Nomad-7-CC-Frame-2027-BRINK-2.jpg?v=1776099822&width=1920', url: 'https://brink.uk/products/santa-cruz-nomad-7-cc-frame-2027' },
    { id: 'v10_2025', name: 'Santa Cruz V10 CC Frame 2025', maker: 'SANTA CRUZ', detail: 'Downhill · 208 mm rear travel · carbon', price: 3999, image: 'https://www.santacruzbicycles.com/cdn/shop/files/MY25_V10_CC_Frame_GlossBlackSparkle_ac3cde98-269b-4630-9627-55b11a8a71bd.png?width=1200', url: 'https://www.santacruzbicycles.com/en-gb/products/v-10-frame-2025' },
    { id: 'sb160', name: 'Yeti SB160 T-Series Frame', maker: 'YETI', detail: 'Enduro · 160 mm rear travel · carbon', price: 2695, image: 'https://www.biketart.com/cdn/shop/files/yeti-sb160-frame-2026-turquoise-l-1199460186.jpg?v=1761569180&width=1200', url: 'https://www.biketart.com/products/yeti-sb160-frame-2026' },
    { id: 'ripmo', name: 'Ibis Ripmo V3 Carbon Frame', maker: 'IBIS', detail: 'All-mountain · 150 mm rear travel · carbon', price: 3599, image: 'https://www.sefiles.net/merchant/7890/images/large/RipmoV3-Color2-FrameOnly-Side-2139.jpg', url: 'https://www.evocycles.co.uk/ibis-ripmo-deposit/mpn%3AIbis_ripmo_deposit/' },
    { id: 'meta_sx_v4', name: 'Commencal Meta SX V4 Frame', maker: 'COMMENCAL', detail: 'Enduro · MX · aluminium', price: 1400, image: 'https://www.commencal.com/dw/image/v2/BFNN_PRD/on/demandware.static/-/Sites-commencal-master/default/dw8d0e31eb/images/22CMETAAMGN_01_2000.jpg?q=70', url: 'https://www.commencal.com/uk/en/frame-commencal-meta-sx-keswick-green/22CMETAAMGNXL.html' },
    { id: 'meta_tr_v4', name: 'Commencal Meta TR V4 Frame', maker: 'COMMENCAL', detail: 'Trail · 140 mm rear travel · aluminium', price: 1100, image: 'https://www.commencal.com/on/demandware.static/-/Sites-commencal-master/default/dw1c695846/images/FT5MTRV41.jpg', url: 'https://www.commencal.com/uk/en/bikes/frames/' },
    { id: 'supreme_dh_v4', name: 'Commencal Supreme DH V4 Frame', maker: 'COMMENCAL', detail: 'Downhill · 200 mm rear travel · aluminium', price: 1100, image: 'https://www.commencal.com/on/demandware.static/-/Sites-commencal-master/default/dwc6b527f7/images/22CSUPTM_01_2000.jpg', url: 'https://www.commencal.com/uk/en/frame-commencal-supreme-dh-xs-mug-off/22CSUPXSGN.html' },
    { id: 'meta_ht_v3', name: 'Commencal Meta HT V3 Frame', maker: 'COMMENCAL', detail: 'Hardtail · trail · aluminium', price: 700, image: 'https://www.commencal.com/on/demandware.static/-/Sites-commencal-master/default/dwc5c3cb8c/images/FT5MHTV31_00.jpg?sh=480&sw=800', url: 'https://www.commencal.com/en/FT5MHTV31.html' },
    { id: 'ripley-v5', name: 'Ibis Ripley V5 Carbon Frame', maker: 'IBIS', detail: 'Trail · 130 mm rear travel · carbon · frame only', price: null, image: 'https://rowneysports.com/cdn/shop/files/RipleyV5-Color1-FrameOnly-Side-2142.jpg?v=1725855729&width=1000', url: 'https://rowneysports.com/products/my25-ibis-cycles-ripley-v5-frame-only' },
    { id: 'pivot-firebird', name: 'Pivot Firebird Carbon Frame', maker: 'PIVOT', detail: 'Enduro · 165 mm rear travel · carbon', price: null, image: 'https://cdn.shopify.com/s/files/1/0576/7954/4474/files/00FBCV5---FRM--YELMD---ZN_1.png?v=1787253351', url: 'https://www.pivotcycles.com/en-us/products/firebird-frame' },
    { id: 'pivot-switchblade', name: 'Pivot Switchblade Carbon Frame', maker: 'PIVOT', detail: 'All-mountain · 142 mm rear travel · carbon', price: null, image: 'https://cdn.shopify.com/s/files/1/0576/7954/4474/files/00SWBV6---FRM--BLNLG---CN.png?v=1767047474', url: 'https://www.pivotcycles.com/en-us/products/switchblade-frame' },
    { id: 'giant-reign-advanced', name: 'Giant Reign Advanced Frameset', maker: 'GIANT', detail: 'Enduro · 160 mm rear travel · carbon · 2025', price: 2625, image: 'https://images2.giant-bicycles.com/b_white%2Cc_pad%2Ch_1200%2Cq_90%2Cw_1200/arjz8ymmc4ifdtj3fxxw/MY25ReignAdvanced-FR_ColorA.jpg', url: 'https://www.giant-bicycles.com/gb/reign-advanced-frameset-2025' },
    { id: 'giant-glory-advanced', name: 'Giant Glory Advanced Frameset', maker: 'GIANT', detail: 'Downhill · 200 mm rear travel · carbon · 2025', price: 2999, image: 'https://images2.giant-bicycles.com/b_white%2Cc_pad%2Ch_1200%2Cq_90%2Cw_1200/uxdkmhb0jhoswgjrfb0b/MY25GloryAdvanced-FR_ColorAQuarry.jpg', url: 'https://www.giant-bicycles.com/gb/glory-advanced-frameset-2025' },
    { id: 'yeti-sb140', name: 'Yeti SB140 T-Series Frame', maker: 'YETI', detail: 'Trail · 140 mm rear travel · carbon · 2026', price: 3999, image: 'https://yeticycles-prod.zaneray.com/cms/images/4c2eced2-7f62-4cc9-aa6a-588fb947a3b3_2023_YetiCycles_Frame_Dark_SB140_Profile.jpg?auto=compress%2Cformat&h=840&rect=480%2C0%2C1920%2C1920&w=840', url: 'https://www.biketart.com/products/yeti-sb140-frame-2026' },
    { id: 'transition-sentinel-carbon', name: 'Transition Sentinel Carbon Frameset', maker: 'TRANSITION', detail: 'Trail/enduro · 150 mm rear travel · carbon', price: 3399, image: 'https://www.transitionbikes.com/images/C1-Senti-XT-DersertDusk-Side.avif', url: 'https://www.thearkcycles.co.uk/shop/bikes/mountain/transition-sentinel-carbon-mtb-frameset-7778/' },
    { id: 'transition-spire-carbon', name: 'Transition Spire Carbon Frameset', maker: 'TRANSITION', detail: 'Enduro · 170 mm rear travel · carbon', price: 3299, image: 'https://www.transitionbikes.com/images/C2-Spire-Carbon-E90-B.avif', url: 'https://www.rockinbikes.co.uk/bikes/mountain-bikes/transition-spire-carbon-mtb-frame-set-in-galactic-black__14021' }
  ]},
  { id: 'fork', name: 'Fork', icon: '⟋', options: [
    { id: 'air120', name: 'Air fork · 120 mm', detail: 'Light and efficient for trail riding', price: 360 },
    { id: 'air140', name: 'Air fork · 140 mm', detail: 'Extra travel for rougher trails', price: 490 },
    { id: 'air160', name: 'Air fork · 160 mm', detail: 'Long travel for big descents', price: 620 },
    { id: 'fox36', name: 'FOX 36 Factory GRIP X2', detail: '160 mm · trail/enduro · 29”', price: 1399, url: 'https://www.biketart.com/products/fox-36-float-factory-grip-x2-fork-2026' },
    { id: 'fox38', name: 'FOX 38 Factory GRIP X2', detail: '170 mm · enduro · 29”', price: 1439, url: 'https://www.thebikefactory.co.uk/product/166993182/fox-38-factory-grip-x2-tapered-fork-29-170mm-kaboltx-110-44mm/option/' },
    { id: 'lyrik', name: 'RockShox Lyrik Ultimate Charger 3.1', detail: '160 mm · all-mountain · 29”', price: 1079, url: 'https://www.tredz.co.uk/.RockShox-Lyrik-Ultimate-Charger-3-1-RC2-29-Boost-Fork_269737.htm' },
    { id: 'zeb', name: 'RockShox ZEB Ultimate Charger 3.1', detail: '170 mm · enduro · 29”', price: 1119, url: 'https://brink.uk/products/rockshox-zeb-ultimate-charger-3-1-rc2-a3-29-fork' },
    { id: 'ohlins36', name: 'Öhlins RXF36 m.3 Air TTX18', detail: '150 mm · trail · 29”', price: 1299, url: 'https://www.tritoncycles.co.uk/frames-forks-c6/suspension-forks-c52/ohlins-rxf36-m-3-air-ttx18-mtb-suspension-fork-29-p79533' },
    { id: 'ohlins38', name: 'Öhlins RXF38 m.2 Air TTX18', detail: '170 mm · enduro · 29”', price: 1499, url: 'https://www.pedalz.co.uk/products/ohlins-rxf38-m-2-air-ttx18-mtb-suspension-fork-29' },
    { id: 'fox40', name: 'FOX 40 Factory GRIP X2', detail: '203 mm · downhill · dual crown · 29”', price: 2099, url: 'https://www.silverfish-uk.com/brands/fox/forks.html?damper=GRIP+X2&fork_model%5B0%5D=36&fork_model%5B1%5D=40' },
    { id: 'boxxer', name: 'RockShox BoXXer Ultimate Charger 3.2', detail: '200 mm · downhill · dual crown · 29”', price: 1945, url: 'https://www.tredz.co.uk/.RockShox-BoXXer-Ultimate-Charger-3-2-D2-29-Boost-Forks_281556.htm' },
    { id: 'dh38', name: 'Öhlins DH38 m.2 Coil TTX18', detail: '200 mm · downhill · dual crown · 29” / 27.5”', price: 1799, url: 'https://www.cyclefixlondon.co.uk/shop/dh38-m-2-coil-ttx18-downhill-fork-29-or-27-5-200mm-fdmtb-3820-2520' },
    { id: 'bomber58', name: 'Marzocchi Bomber 58 GRIP', detail: '203 mm · downhill · dual crown · 27.5”', price: 1189, url: 'https://www.silverfish-uk.com/products/components.html?discipline=Downhill&product_brand=Marzocchi' }
  ]},
  { id: 'shock', name: 'Rear Shock', icon: '↕', options: [
    { id: 'floatx2', name: 'FOX FLOAT X2 Factory', detail: 'Air · gravity/enduro · frame-specific size', price: 849, url: 'https://www.biketart.com/products/fox-x2-factory-shock-2026' },
    { id: 'dhx2', name: 'FOX DHX2 Factory', detail: 'Coil · frame-specific size · spring sold separately', price: 829, url: 'https://www.biketart.com/products/fox-dhx2-factory-coil-shock-2026' },
    { id: 'vivid', name: 'RockShox Vivid Coil Ultimate DH RC2', detail: 'Coil · downhill · frame size & spring required', price: 629, url: 'https://www.leisurelakesbikes.com/parts/suspension/rockshox-vivid-coil-ultimate-dh-rc2-rear-shock-2025__415912' },
    { id: 'ttx22', name: 'Öhlins TTX22M.2', detail: 'Coil · frame-specific size · spring sold separately', price: 889, url: 'https://20twentystore.com/collections/shocks/products/ohlins-ttx22m2-coil-shock' },
    { id: 'ttx2air', name: 'Öhlins TTX2Air m.2', detail: 'Air · trail/enduro · frame-specific size', price: 799, url: 'https://www.tftuned.com/shocks/ohlins/ohlins-ttx-air/c646' },
    { id: 'bombercr', name: 'Marzocchi Bomber CR', detail: 'Coil · frame-specific size · spring sold separately', price: 359, url: 'https://www.biketart.com/products/marzocchi-bomber-cr-shock-2025' }
  ]},
  { id: 'wheels', name: 'Wheels', icon: '◉', options: [
    { id: '29', name: '29” Trail wheelset', detail: 'A pair · rolls over rough ground with confidence', price: 390 },
    { id: '275', name: '27.5” Agile wheelset', detail: 'A pair · playful handling and quick turns', price: 350 },
    { id: 'mullet', name: 'Mullet wheelset', detail: '29” front / 27.5” rear · pair', price: 440 },
    { id: 'hope-fortus30', name: 'Hope Fortus 30 Pro 5', detail: '29” Boost wheelset · alloy · tubeless ready', price: 630, url: 'https://www.hopetech.com/products/wheels/trail/fortus-30-pro-5/' },
    { id: 'hope-fortus30sc', name: 'Hope Fortus 30SC Pro 5', detail: '29” Boost wheelset · lighter single-cavity rim · pair estimate', price: 600, url: 'https://www.hopetech.com/products/wheels/enduro/fortus-30-single-cavity-pro-5/' },
    { id: 'shimano-xt', name: 'Shimano Deore XT WH-M8120', detail: '29” Boost wheelset · 30 mm internal rim · pair estimate', price: 430, url: 'https://productinfo.shimano.com/index.html/spec/mtb-wheel-disc-brake' },
    { id: 'shimano-deore', name: 'Shimano Deore WH-MT620', detail: '29” Boost wheelset · durable alloy · pair estimate', price: 300, url: 'https://productinfo.shimano.com/index.html/spec/mtb-wheel-disc-brake' },
    { id: 'dt-ex1700', name: 'DT Swiss EX 1700', detail: '29” enduro wheelset · alloy · pair estimate', price: 650, url: 'https://www.dtswiss.com/en/wheels/wheels-mtb/enduro/ex-1700-spline' }
  ]},
  { id: 'tyres', name: 'Tyres', icon: '◌', options: [
    { id: 'maxxis-minion', name: 'Maxxis Minion DHF + DHR II', detail: 'Front and rear pair · aggressive trail/enduro grip · pair estimate', price: 150, url: 'https://www.maxxis.com/us/tire/minion-dhf/' },
    { id: 'maxxis-assegai', name: 'Maxxis Assegai + DHR II', detail: 'Front and rear pair · high grip for steep trails · pair estimate', price: 145, url: 'https://www.maxxis.com/us/tire/assegai/' },
    { id: 'schwalbe-mary-betty', name: 'Schwalbe Magic Mary + Big Betty', detail: 'Front and rear pair · gravity casing · soft compound', price: 136, url: 'https://www.westbrookcycles.co.uk/all-products?availability=0&biketype=mtb%7Ctt%2Ftri&brand=schwalbe%7Cmaxxis&f=t&items=120&sortby=latestdesc' },
    { id: 'schwalbe-wicked', name: 'Schwalbe Wicked Will pair', detail: 'Two tyres · faster rolling trail setup', price: 126, url: 'https://www.westbrookcycles.co.uk/all-products?availability=0&biketype=mtb%7Ctt%2Ftri&brand=schwalbe%7Cmaxxis&f=t&items=120&sortby=latestdesc' },
    { id: 'continental-kryptotal', name: 'Continental Kryptotal F + R', detail: 'Front and rear pair · enduro casing · pair estimate', price: 138, url: 'https://www.westbrookcycles.co.uk/components/tyres?availability=2&biketype=mtb&brand=schwalbe%7Ccontinental&f=t&items=240&sortby=titledesc' },
    { id: 'michelin-wild', name: 'Michelin Wild Enduro pair', detail: 'Front and rear pair · tubeless ready · pair estimate', price: 136, url: 'https://www.westbrookcycles.co.uk/all-products?availability=2&category=pedals%7Cjackets%7Ctyres&f=t&items=240&sortby=titledesc' },
    { id: 'pirelli-scorpion', name: 'Pirelli Scorpion Enduro M + R', detail: 'Front and rear pair · gravity casing · pair estimate', price: 140, url: 'https://www.westbrookcycles.co.uk/all-products?availability=2&category=tyres%7Cglasses%7Cpower+meters&f=t&items=240&sortby=titledesc' },
    { id: 'bontrager-xr5', name: 'Bontrager Sainte-Anne XR pair', detail: 'Front and rear pair · trail casing · pair estimate', price: 120, url: 'https://www.westbrookcycles.co.uk/all-products?availability=2&category=full+suspension+mtb+frames%7Csuspension+servicing%7Ctyres&f=t&items=180&sortby=titledesc' }
  ]},
  { id: 'drivetrain', name: 'Drivetrain', icon: '⚙', options: [
    { id: 'deore-m6100-set', name: 'Shimano Deore M6100 1×12', detail: 'Complete mechanical drivetrain · price estimate', price: 329, url: 'https://www.westbrookcycles.co.uk/brands/shimano/deore?availability=2&f=t&sortby=priceasc' },
    { id: 'xt-m8100-set', name: 'Shimano Deore XT M8100 1×12', detail: 'Complete mechanical drivetrain · price estimate', price: 535, url: 'https://www.velostrive.co.uk/cycle/75237/Shimano-Deore-XT-1x12s-Drivetrain-Groupset/' },
    { id: 'gx-eagle-set', name: 'SRAM GX Eagle 1×12', detail: 'Complete mechanical Eagle drivetrain · price estimate', price: 499, url: 'https://www.sram.com/en/sram/mountain/collections/eagle' },
    { id: 'gx-transmission-set', name: 'SRAM GX T-Type Eagle Transmission AXS', detail: 'Complete wireless drivetrain · price estimate', price: 999, url: 'https://www.westbrookcycles.co.uk/all-products?availability=0&brand=sram%7Cendura&category=groupsets&f=t&items=240&sortby=latestdesc' },
    { id: 'adventx-set', name: 'MicroSHIFT Advent X 1×10', detail: 'Affordable wide-range mechanical drivetrain · estimate', price: 169, url: 'https://www.microshift.com/products/groupsets/advent-x/' },
    { id: 'custom', name: 'Build a custom drivetrain', detail: 'Choose a derailleur, shifter, cassette, chain and crankset', price: 0 }
  ]},
  { id: 'derailleur', name: 'Derailleur', icon: '↗', options: [
    { id: 'rd-m6100', name: 'Shimano Deore RD-M6100', detail: '12-speed mechanical · match shifter and cassette', price: 64, url: 'https://www.westbrookcycles.co.uk/brands/shimano/deore?availability=2&f=t&sortby=priceasc' },
    { id: 'rd-m7100', name: 'Shimano SLX RD-M7100', detail: '12-speed mechanical · match shifter and cassette', price: 83, url: 'https://www.tredz.co.uk/.Shimano-SLX-M7100-12-Speed-Rear-Derailleur_215781.htm' },
    { id: 'rd-m8100', name: 'Shimano XT RD-M8100', detail: '12-speed mechanical · match shifter and cassette', price: 105, url: 'https://www.halfords.com/cycling/bike-parts/gears-drivetrain-and-cables/shimano-xt-rd-m8100-12-speed-rear-derailleur-sgs-402630.html' },
    { id: 'gx-rd', name: 'SRAM GX Eagle 12-speed', detail: 'Mechanical Eagle · compatible Eagle shifter required', price: 104, url: 'https://www.westbrookcycles.co.uk/gx_eagle_12-speed_rear_derailleur-5864' },
    { id: 'nx-rd', name: 'SRAM NX Eagle 12-speed', detail: 'Mechanical Eagle · compatible Eagle shifter required', price: 80, url: 'https://www.sram.com/en/sram/mountain/collections/eagle' },
    { id: 'adventx-rd', name: 'MicroSHIFT Advent X', detail: '10-speed mechanical · pair with Advent X shifter', price: 70, url: 'https://www.microshift.com/products/groupsets/advent-x/' },
    { id: 'box-rd', name: 'BOX Three Prime 9', detail: '9-speed mechanical · wide-range setup', price: 100, url: 'https://boxcomponents.com/collections/prime-9' }
  ]},
  { id: 'shifter', name: 'Shifter', icon: '⇆', options: [
    { id: 'sl-m6100', name: 'Shimano Deore SL-M6100', detail: '12-speed · match Shimano derailleur', price: 35, url: 'https://www.westbrookcycles.co.uk/brands/shimano/deore?availability=2&f=t&sortby=priceasc' },
    { id: 'sl-m7100', name: 'Shimano SLX SL-M7100', detail: '12-speed · match Shimano derailleur', price: 40, url: 'https://www.westbrookcycles.co.uk/brands/shimano/slx?availability=2&f=t&sortby=priceasc' },
    { id: 'sl-m8100', name: 'Shimano XT SL-M8100', detail: '12-speed · match Shimano derailleur', price: 45, url: 'https://www.westbrookcycles.co.uk/brands/shimano/deore-xt?availability=2&f=t&sortby=priceasc' },
    { id: 'sram-gx-shifter', name: 'SRAM GX Eagle Trigger', detail: '12-speed · match Eagle derailleur', price: 45, url: 'https://www.sram.com/en/sram/mountain/collections/eagle' },
    { id: 'adventx-shifter', name: 'MicroSHIFT Advent X Shifter', detail: '10-speed · match Advent X derailleur', price: 35, url: 'https://www.microshift.com/products/shifters/sl-m9505-r/' },
    { id: 'box-shifter', name: 'BOX Three Prime 9 Shifter', detail: '9-speed · match BOX Prime 9 derailleur', price: 55, url: 'https://boxcomponents.com/collections/prime-9' }
  ]},
  { id: 'cassette', name: 'Cassette', icon: '◉', options: [
    { id: 'cs-m6100', name: 'Shimano Deore CS-M6100', detail: '12-speed · Micro Spline freehub', price: 60, url: 'https://www.westbrookcycles.co.uk/brands/shimano/deore?availability=2&f=t&sortby=priceasc' },
    { id: 'cs-m7100', name: 'Shimano SLX CS-M7100', detail: '12-speed · Micro Spline freehub', price: 95, url: 'https://www.westbrookcycles.co.uk/brands/shimano/slx?availability=2&f=t&sortby=priceasc' },
    { id: 'cs-m8100', name: 'Shimano XT CS-M8100', detail: '12-speed · Micro Spline freehub', price: 95, url: 'https://www.tredz.co.uk/.Shimano-XT-M8100-12-Speed-Cassette_215806.htm' },
    { id: 'pg1230', name: 'SRAM NX Eagle PG-1230', detail: '12-speed · fits standard HG freehub', price: 100, url: 'https://www.sram.com/en/sram/models/cs-pg-1230-a1' },
    { id: 'xg1275', name: 'SRAM GX Eagle XG-1275', detail: '12-speed · XD driver required', price: 174, url: 'https://www.westbrookcycles.co.uk/all-products?availability=2&category=hubs%7Ccassettes&f=t&items=180&sortby=pricedesc' },
    { id: 'adventx-cassette', name: 'MicroSHIFT Advent X CS-H104', detail: '10-speed · fits standard HG freehub', price: 50, url: 'https://www.microshift.com/products/cassettes/cs-h104/' },
    { id: 'sunrace-mz90', name: 'SunRace MZ90', detail: '12-speed · wide range · check driver fit', price: 110, url: 'https://www.sunrace.com/en/products/detail/csmz90' },
    { id: 'garbaruk-cassette', name: 'Garbaruk 12-speed cassette', detail: 'Wide-range lightweight option · check driver fit', price: 280, url: 'https://garbaruk.com/cassettes.html' }
  ]},
  { id: 'chain', name: 'Chain', icon: '⛓', options: [
    { id: 'cn-m6100', name: 'Shimano Deore CN-M6100', detail: '12-speed · match cassette and chainring', price: 25, url: 'https://www.westbrookcycles.co.uk/brands/shimano/deore?availability=2&f=t&sortby=priceasc' },
    { id: 'cn-m7100', name: 'Shimano SLX CN-M7100', detail: '12-speed · match cassette and chainring', price: 30, url: 'https://www.westbrookcycles.co.uk/brands/shimano/slx?availability=2&f=t&sortby=priceasc' },
    { id: 'sram-nx-chain', name: 'SRAM NX Eagle Chain', detail: '12-speed · Eagle compatible', price: 25, url: 'https://www.sram.com/en/sram/mountain/collections/eagle' },
    { id: 'sram-gx-chain', name: 'SRAM GX Eagle Chain', detail: '12-speed · Eagle compatible', price: 35, url: 'https://www.sram.com/en/sram/mountain/collections/eagle' },
    { id: 'kmc-x12', name: 'KMC X12', detail: '12-speed · check compatibility with drivetrain', price: 40, url: 'https://www.kmcchain.com/en/product/bicycle-chain-x12' },
    { id: 'connex-12s', name: 'Wippermann Connex 12sX', detail: '12-speed · reusable Connex link', price: 65, url: 'https://www.connexchain.com/en/bicycle-chains/connex-12sX' }
  ]},
  { id: 'cranks', name: 'Cranks', icon: '⟳', options: [
    { id: 'fc-m6100', name: 'Shimano Deore FC-M6100', detail: '12-speed · alloy · 30T or 32T ring', price: 95, url: 'https://www.highonbikes.com/products/shimano-deore-fc-m6100-crankset-12-speed-52mm-chainline' },
    { id: 'fc-m7100', name: 'Shimano SLX FC-M7100', detail: '12-speed · alloy · chainring included', price: 119, url: 'https://www.westbrookcycles.co.uk/brands/shimano/slx?availability=2&f=t&sortby=priceasc' },
    { id: 'fc-m8100', name: 'Shimano XT FC-M8100', detail: '12-speed · Hollowtech II · chainring included', price: 150, url: 'https://www.tredz.co.uk/mountain-bike-cranks-chainsets' },
    { id: 'sram-gx-crank', name: 'SRAM GX Eagle DUB', detail: '12-speed · DUB bottom bracket fit', price: 130, url: 'https://www.tredz.co.uk/mountain-bike-cranks-chainsets' },
    { id: 'sram-nx-crank', name: 'SRAM NX Eagle DUB', detail: '12-speed · DUB bottom bracket fit', price: 105, url: 'https://www.sram.com/en/sram/mountain/collections/eagle' },
    { id: 'raceface-aeffect', name: 'Race Face Aeffect R', detail: 'Alloy trail crankset · check chainline and BB', price: 150, url: 'https://www.raceface.com/collections/cranks' },
    { id: 'hope-evo', name: 'Hope EVO Cranks', detail: 'Made in the UK · check spindle and bottom bracket fit', price: 350, url: 'https://www.hopetech.com/products/cranks/' },
    { id: 'ethirteen-helix', name: 'e*thirteen Helix Race Carbon Cranks', detail: 'Carbon trail crankset · check chainline and BB', price: 300, url: 'https://www.ethirteen.com/collections/cranks' }
  ]},
  { id: 'brakes', name: 'Brakes', icon: '◉', options: [
    { id: 'hope-v4', name: 'Hope Tech 4 V4', detail: 'Front + rear 4-piston set · rotors extra · pair from RRP', price: 576, url: 'https://www.hopetech.com/products/brakes/enduro/tech-4-v4/' },
    { id: 'hope-e4', name: 'Hope Tech 4 E4', detail: 'Front + rear 4-piston trail set · rotors extra · estimate', price: 450, url: 'https://www.hopetech.com/products/brakes/' },
    { id: 'shimano-xtr', name: 'Shimano XTR M9220', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 460, url: 'https://productinfo.shimano.com/' },
    { id: 'shimano-xt', name: 'Shimano Deore XT M8120', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 260, url: 'https://pricespy.co.uk/product.php?p=12615499' },
    { id: 'shimano-slx', name: 'Shimano SLX M7120', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 190, url: 'https://productinfo.shimano.com/' },
    { id: 'shimano-deore', name: 'Shimano Deore M6120', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 140, url: 'https://productinfo.shimano.com/' },
    { id: 'sram-maven-ultimate', name: 'SRAM Maven Ultimate', detail: 'Front + rear gravity set · rotors extra · estimate', price: 650, url: 'https://www.sram.com/en/sram/models/DB-MVN-ULT-B1' },
    { id: 'sram-maven-silver', name: 'SRAM Maven Silver', detail: 'Front + rear gravity set · rotors extra · estimate', price: 500, url: 'https://www.sram.com/en/sram/models/DB-MVN-SLV-B1' },
    { id: 'sram-code-rsc', name: 'SRAM Code RSC', detail: 'Front + rear 4-piston gravity set · rotors extra · estimate', price: 480, url: 'https://www.sram.com/en/sram/models/DB-CODE-RSC-A1' },
    { id: 'trp-dhr-evo', name: 'TRP DH-R Evo', detail: 'Front + rear downhill set · rotors extra · estimate', price: 450, url: 'https://www.balfesbikes.co.uk/components/brakes/trp-dh-r-evo-hydraulic-disc-brake-set-in-black__91834' },
    { id: 'trp-slate-evo', name: 'TRP Slate Evo', detail: 'Front + rear trail set · rotors extra · estimate', price: 260, url: 'https://www.trpcycling.com/products/slate-evo' },
    { id: 'magura-mt7', name: 'Magura MT7 Pro', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 360, url: 'https://magura.com/product/mt7-pro/' },
    { id: 'hayes-dominion-a4', name: 'Hayes Dominion A4', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 500, url: 'https://hayesbicycle.com/collections/dominion-brakes' },
    { id: 'formula-cura4', name: 'Formula Cura 4', detail: 'Front + rear 4-piston set · rotors extra · estimate', price: 400, url: 'https://www.rideformula.com/cat/mtb-brakes/' }
  ]},
  { id: 'cockpit', name: 'Cockpit', icon: '⌁', options: [
    { id: 'trail', name: 'Trail cockpit · alloy', detail: 'Bar + stem + lock-on grips · complete set estimate', price: 180 },
    { id: 'light', name: 'Lightweight cockpit · carbon', detail: 'Carbon bar + compact stem + grips · set estimate', price: 390 },
    { id: 'gravity', name: 'Gravity cockpit · high rise', detail: 'High-rise bar + short stem + grips · set estimate', price: 240 },
    { id: 'hope-35', name: 'Hope AM Carbon + AM stem', detail: 'Carbon bar + 35 mm stem + grips · set estimate', price: 390, url: 'https://www.hopetech.com/products/cockpit/' },
    { id: 'burgtec-enduro', name: 'Burgtec Ride Wide + Enduro MK3', detail: 'Alloy bar + 35 mm stem + Bartender grips · estimate', price: 210, url: 'https://www.wheeliebikeshop.com/collections/bikescomponents' },
    { id: 'burgtec-carbon', name: 'Burgtec Carbon Enduro cockpit', detail: 'Carbon bar + Enduro MK3 stem + grips · estimate', price: 280, url: 'https://www.wheeliebikeshop.com/collections/bikescomponents' },
    { id: 'deity-copperhead', name: 'Deity Blacklabel + Copperhead', detail: 'Alloy bar + 35 mm stem + grips · estimate', price: 230, url: 'https://www.cyclesolutions.co.uk/components/deity' },
    { id: 'deity-speedway', name: 'Deity Speedway Carbon cockpit', detail: 'Carbon bar + Copperhead stem + grips · estimate', price: 320, url: 'https://www.certini.co.uk/deity' },
    { id: 'dmr-odub', name: 'DMR ODUB + Defy stem', detail: 'Alloy bar + stem + DeathGrip grips · estimate', price: 180, url: 'https://www.wheeliebikeshop.com/collections/bikescomponents' },
    { id: 'renthal-fatbar', name: 'Renthal Fatbar + Apex stem', detail: 'Alloy bar + 35 mm stem + lock-on grips · estimate', price: 220, url: 'https://www.westbrookcycles.co.uk/components/handlebars/mtb_handlebars' },
    { id: 'raceface-turbine', name: 'Race Face Turbine cockpit', detail: 'Alloy bar + Turbine stem + grips · estimate', price: 250, url: 'https://www.westbrookcycles.co.uk/components?availability=2&biketype=mtb&category=handlebars%7Chandlebar+stems' },
    { id: 'oneup-carbon', name: 'OneUp Carbon cockpit', detail: 'Carbon bar + stem + thick grips · estimate', price: 320, url: 'https://www.westbrookcycles.co.uk/components/handlebars/mtb_handlebars' },
    { id: 'title-ah1', name: 'Title AH1 + ST1 cockpit', detail: 'Alloy bar + stem + LO1 grips · estimate', price: 260, url: 'https://www.wheeliebikeshop.com/collections/bikescomponents' },
    { id: 'chromag', name: 'Chromag OSX + stem', detail: 'Alloy bar + short stem + grips · estimate', price: 230, url: 'https://www.westbrookcycles.co.uk/components/handlebars/mtb_handlebars' },
    { id: 'sram-descendant', name: 'SRAM Descendant cockpit', detail: 'Alloy bar + stem + lock-on grips · estimate', price: 190, url: 'https://www.westbrookcycles.co.uk/components/handlebars/mtb_handlebars' },
    { id: 'odi-controls', name: 'ODI Elite Pro control set', detail: 'Lock-on grips + bar-end plugs · estimate', price: 30, url: 'https://www.20twentystore.com/collections/steering' }
  ]},
  { id: 'extras', name: 'Extras', icon: '＋', options: [
    { id: 'dropper', name: 'Dropper Seatpost', detail: 'Lower the saddle with a bar remote', price: 180 },
    { id: 'oneup-dropper-v3', name: 'OneUp V3 Dropper Post', detail: '90–240 mm travel options · check frame fit', price: null, url: 'https://www.oneupcomponents.com/products/dropper-post-v3' },
    { id: 'pedals', name: 'Flat Pedals', detail: 'Wide platform with grippy pins', price: 65 },
    { id: 'hope-f22', name: 'Hope F22 Flat Pedals', detail: 'CNC alloy · serviceable · pair', price: 155, url: 'https://www.hopetech.com/products/drivetrain/pedals/f22-flat-pedal/' },
    { id: 'shimano-saint-pd-m821', name: 'Shimano Saint PD-M821', detail: 'Downhill/enduro clip-in SPD pedal · pair', price: null, url: 'https://ride.shimano.com/products/pd-m821' },
    { id: 'guards', name: 'Mudguards', detail: 'Keep spray off on wet trails', price: 38 },
    { id: 'none', name: 'No extras', detail: 'Keep your build simple', price: 0 }
  ]}
];
const defaultSelections = { frame: 'roscoe', fork: null, shock: null, wheels: null, tyres: null, drivetrain: null, derailleur: null, shifter: null, cassette: null, chain: null, cranks: null, brakes: null, cockpit: null, extras: null };
const retailerHosts = [
  'biketart.com', 'brink.uk', 'balfesbikes.co.uk', 'certini.co.uk', 'cyclefixlondon.co.uk', 'cyclesolutions.co.uk',
  'evocycles.co.uk', 'highonbikes.com', 'halfords.com', 'leisurelakesbikes.com', 'pedalz.co.uk', 'silverfish-uk.com',
  'tftuned.com', 'thebikefactory.co.uk', 'tredz.co.uk', 'tritoncycles.co.uk', 'velostrive.co.uk', 'westbrookcycles.co.uk',
  'wheeliebikeshop.com', '20twentystore.com', 'pricespy.co.uk', 'rowneysports.com', 'thearkcycles.co.uk', 'rockinbikes.co.uk'
];
const directFrameShopHosts = ['trekbikes.com', 'specialized.com', 'santacruzbicycles.com', 'forbiddenbike.com', 'commencal.com', 'pivotcycles.com', 'giant-bicycles.com', 'transitionbikes.com'];
function shopLinkFor(option, categoryId) {
  if (option.buyUrl) return { href: option.buyUrl, label: 'Buy this part ↗' };
  if (option.url) {
    try {
      const url = new URL(option.url);
      const host = url.hostname.replace(/^www\./, '');
      const isRetailer = retailerHosts.some(domain => host === domain || host.endsWith(`.${domain}`));
      const isDirectFrameShop = categoryId === 'frame' && directFrameShopHosts.some(domain => host === domain || host.endsWith(`.${domain}`));
      const looksLikeListing = /(^|\/)(collections?|brands|categories|search|all-products|catalog|frames|components|tyres|mountain-bike-cranks-chainsets)(\/|$)/i.test(url.pathname)
        || /[?&](category|brand|availability|items|sortby)=/i.test(url.search);
      if ((isRetailer || isDirectFrameShop) && !looksLikeListing) return { href: option.url, label: 'Buy from seller ↗' };
    } catch { /* Fall through to retailer search for malformed or missing URLs. */ }
  }
  const query = `${option.name} ${categoryId === 'frame' ? 'mountain bike frame' : `${categoryId} mountain bike part`} buy UK`;
  return { href: `https://www.google.com/search?tbm=shop&gl=uk&hl=en-GB&q=${encodeURIComponent(query)}`, label: 'Find a retailer ↗' };
}
function componentIllustration(categoryId) {
  const art = {
    frame: '<circle cx="76" cy="94" r="40"/><circle cx="224" cy="94" r="40"/><path d="m76 94 45-50 39 50H76l28-35 56 35 19-50h-58m0 0h31"/>',
    wheels: '<circle cx="85" cy="78" r="47"/><circle cx="215" cy="78" r="47"/><circle cx="85" cy="78" r="5"/><circle cx="215" cy="78" r="5"/><path d="M85 31v94M38 78h94M52 45l66 66m0-66-66 66M215 31v94m-47-47h94m-80-33 66 66m0-66-66 66"/>',
    tyres: '<circle cx="150" cy="78" r="50" stroke-width="16"/><circle cx="150" cy="78" r="31" stroke-width="2"/><path d="M135 26l-7-13m25 13-2-15m22 22 11-10m-99 34-14-2m13 24-14 5m26 22-8 13m31 0 1 15m23-22 12 10m21-30 14 3"/>',
    brakes: '<circle cx="115" cy="78" r="42"/><circle cx="115" cy="78" r="7"/><path d="M115 36v84m-42-42h84m-72-30 60 60m0-60-60 60"/><path d="M178 42h37l13 14v34l-13 15h-37l-13-15V56z" fill="#697267" stroke="#394139"/>',
    cockpit: '<path d="M150 78V42m-3 5-44-17-26 4-14 12m90-4 44-17 26 4 14 12"/><path d="M58 46h20m122 0h20" stroke-width="12"/><path d="M133 79h34l-7 16h-20z" fill="#697267" stroke="#394139"/>',
    fork: '<path d="M120 24v63l-18 48m78-111v63l18 48"/><path d="M111 24h18m42 0h18M102 135h18m60 0h18" stroke-width="8"/>',
    shock: '<path d="M150 26v104" stroke-width="9"/><path d="m150 40-20 8 40 9-40 9 40 9-40 9 40 9-20 8"/><circle cx="150" cy="27" r="8"/><circle cx="150" cy="130" r="8"/>',
    cranks: '<circle cx="150" cy="78" r="28"/><circle cx="150" cy="78" r="7"/><path d="M150 78 88 37m62 41 55 34" stroke-width="9"/><circle cx="85" cy="35" r="8" fill="#697267"/><circle cx="207" cy="113" r="8" fill="#697267"/>',
    cassette: '<circle cx="150" cy="78" r="48"/><circle cx="150" cy="78" r="37"/><circle cx="150" cy="78" r="27"/><circle cx="150" cy="78" r="17"/><circle cx="150" cy="78" r="6"/><path d="M150 30v96m-48-48h96m-82-34 68 68m0-68-68 68"/>',
    chain: '<path d="M68 54c0-17 13-30 30-30h29v18H98c-7 0-12 5-12 12v48c0 7 5 12 12 12h29v18H98c-17 0-30-13-30-30zM232 102c0 17-13 30-30 30h-29v-18h29c7 0 12-5 12-12V54c0-7-5-12-12-12h-29V24h29c17 0 30 13 30 30z"/><path d="M104 53h92M104 103h92"/>',
    derailleur: '<path d="M92 35h56l24 25-10 24-30 7-20 31H91l-9-18 20-22 2-25-18-9z" fill="#697267" stroke="#394139"/><circle cx="105" cy="111" r="13"/><circle cx="170" cy="94" r="11"/><path d="M108 111 170 94l-8-10M145 42l34 50"/>',
    shifter: '<path d="M105 102h50l22-19-8-35-28-16-22 10 4 24-18 36z" fill="#697267" stroke="#394139"/><path d="m145 58 52-22m-54 30 42-4" stroke-width="6"/>',
    pedals: '<path d="M83 52h134v20H83zM101 72v37m98-37v37"/><path d="M93 109h114v18H93z" fill="#697267" stroke="#394139"/>',
    guards: '<path d="M62 55q88-40 176 0l-14 12q-74-27-148 0z"/><path d="M77 54v45m147-45v45"/>'
  }[categoryId] || '<path d="M80 45h140v64H80zM100 30v94m100-94v94"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 156"><rect width="300" height="156" rx="5" fill="#f2f1eb"/><g fill="none" stroke="#394139" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${art}</g><text x="150" y="146" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" letter-spacing="2" fill="#858a80">${categoryId.toUpperCase()} COMPONENT</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
const officialImagePages = {
  'hope-v4': 'https://www.hopetech.com/products/brakes/enduro/tech-4-v4/',
  'hope-e4': 'https://www.hopetech.com/products/brakes/trail/tech-4-e4/',
  'hope-fortus30': 'https://www.hopetech.com/products/wheels/trail/fortus-30-pro-5/',
  'hope-fortus30sc': 'https://www.hopetech.com/products/wheels/enduro/fortus-30-single-cavity-pro-5/',
  'maxxis-minion': 'https://www.maxxis.com/us/tire/minion-dhf/',
  'maxxis-assegai': 'https://www.maxxis.com/us/tire/assegai/',
  'schwalbe-mary-betty': 'https://www.schwalbe.com/en/Magic-Mary',
  'schwalbe-wicked': 'https://www.schwalbe.com/en/Wicked-Will-11654268',
  'continental-kryptotal': 'https://www.continental-tires.com/products/bicycle/tires/kryptotal-f/',
  'michelin-wild': 'https://www.michelin.co.uk/bicycle/tyres/michelin-wild-enduro-ms-racing-line',
  'pirelli-scorpion': 'https://www.pirelli.com/tyres/en-gb/bike/tyres/catalogue/scorpion-enduro-m',
  'bontrager-xr5': 'https://www.trekbikes.com/us/en_US/equipment/cycling-components/bike-tires/tubeless-ready-bike-tires/tubeless-ready-mountain-bike-tires/bontrager-sainte-anne-pro-xr-tlr-mtb-tire/p/44575/',
  'ripley-v5': 'https://rowneysports.com/products/my25-ibis-cycles-ripley-v5-frame-only',
  'pivot-firebird': 'https://www.pivotcycles.com/en-us/products/firebird-frame',
  'pivot-switchblade': 'https://www.pivotcycles.com/en-us/products/switchblade-frame',
  'giant-reign-advanced': 'https://www.giant-bicycles.com/gb/reign-advanced-frameset-2025',
  'giant-glory-advanced': 'https://www.giant-bicycles.com/gb/glory-advanced-frameset-2025',
  'yeti-sb140': 'https://yeticycles.com/en-us/bikes/sb140',
  'transition-sentinel-carbon': 'https://www.thearkcycles.co.uk/shop/bikes/mountain/transition-sentinel-carbon-mtb-frameset-7778/',
  'transition-spire-carbon': 'https://www.rockinbikes.co.uk/bikes/mountain-bikes/transition-spire-carbon-mtb-frame-set-in-galactic-black__14021',
  'hope-evo': 'https://www.hopetech.com/products/drivetrain/cranksets/evo-crankset/',
  'sram-maven-ultimate': 'https://www.sram.com/en/sram/models/DB-MVN-ULT-B1',
  'sram-maven-silver': 'https://www.sram.com/en/sram/models/DB-MVN-SLV-B1',
  'sram-code-rsc': 'https://www.sram.com/en/sram/models/DB-CODE-RSC-A1',
  'magura-mt7': 'https://magura.com/product/mt7-pro/',
  'trp-dhr-evo': 'https://eu.trpcycling.com/products/dh-r-evo',
  'trp-slate-evo': 'https://www.trpcycling.com/products/slate-evo',
  'hayes-dominion-a4': 'https://eu.hayesbicycle.com/collections/dirt-jump/products/dominion-a4-srl-brake-kit',
  'formula-cura4': 'https://www.rideformula.com/products/mtb-brakes/cura4/',
  'fox36': 'https://ridefox.com/products/my27-fox-36-factory-gripx2',
  'fox38': 'https://ridefox.com/products/my27-fox-38-factory',
  'fox40': 'https://eu.ridefox.com/products/fox-40-factory-grip-x2',
  'floatx2': 'https://eu.ridefox.com/en/products/fox-float-x2-factory',
  'dhx2': 'https://eu.ridefox.com/en/products/fox-dhx2-factory',
  'lyrik': 'https://www.sram.com/en/rockshox/models/fs-lyrk-ult-e1',
  'zeb': 'https://www.sram.com/en/rockshox/models/fs-zeb-ult-a3',
  'boxxer': 'https://www.sram.com/en/rockshox/models/fs-bxr-ult-d1',
  'ohlins36': 'https://www.ohlins.com/en-us/mountain-bike/front-forks/am-rxf36-m-3-air-ttx18-29-51-160',
  'ohlins38': 'https://www.ohlins.com/en-us/bicycle/front-forks/am-rxf38-m-2-air-ttx18-29-44-180',
  'dh38': 'https://www.ohlins.com/en-us/mountain-bike/front-forks/am-dh38-m-2-air-ttx18-29-27-5-200',
  'ttx22': 'https://www.ohlins.com/en-us/bicycle/rear-shocks/ttx22m-2-coil-tm-pb-185x55-am',
  'ttx2air': 'https://www.ohlins.com/en-us/bicycle/rear-shocks/ttx2air-m-2-230x65-am',
  'bombercr': 'https://www.marzocchi.com/products/bomber-cr',
  'bomber58': 'https://bike.marzocchi.com/products/bomber-58',
  'adventx-shifter': 'https://www.microshift.com/products/shifters/sl-m9505-r/',
  'adventx-cassette': 'https://www.microshift.com/products/cassettes/cs-h104/',
  'adventx-rd': 'https://www.microshift.com/models/rd-m6205am/',
  'gx-rd': 'https://www.sram.com/en/sram/models/rd-gx-1-b2',
  'nx-rd': 'https://www.sram.com/en/sram/models/rd-nx-1-b1',
  'sram-gx-shifter': 'https://www.sram.com/en/sram/models/sl-gx-1-a1',
  'xg1275': 'https://www.sram.com/en/sram/models/cs-xg-1275-b1',
  'sram-gx-chain': 'https://www.sram.com/en/sram/models/cn-eagl-gx-a1',
  'sram-nx-chain': 'https://www.sram.com/en/sram/models/cn-eagl-nx-a1',
  'sram-gx-crank': 'https://www.sram.com/en/sram/models/fc-gx-1-c1',
  'sram-nx-crank': 'https://www.sram.com/en/sram/models/fc-nx-1-b1',
  'vivid': 'https://www.sram.com/en/rockshox/models/rs-vivc-udh-c1',
  'sram-descendant': 'https://www.sram.com/en/sram/models/hb-dmn-riser-35-a1',
  'raceface-aeffect': 'https://www.raceface.com/collections/crank-ring/products/aeffect-r-crankset',
  'ethirteen-helix': 'https://www.ethirteen.com/products/helix-race-carbon-cranks',
  'box-rd': 'https://boxcomponents.com/products/box-one-prime-9-rear-derailleurs',
  'box-shifter': 'https://boxcomponents.com/products/box-three-prime-9-shifters',
  'oneup-dropper-v3': 'https://www.oneupcomponents.com/products/dropper-post-v3',
  'hope-f22': 'https://www.hopetech.com/products/drivetrain/pedals/f22-flat-pedal/',
  'shimano-saint-pd-m821': 'https://ride.shimano.com/products/pd-m821',
  'sunrace-mz90': 'https://www.sunrace.com/en/products/detail/csmz90',
  'garbaruk-cassette': 'https://global.garbaruk.com/shop/mtb-cassette-12-speed-shimano-hg-798?category=1',
  'kmc-x12': 'https://www.kmcchain.com/en/product/bicycle-chain-x12',
  'connex-12s': 'https://www.connexchain.com/en/bicycle-chains/connex-12sX',
  'hope-35': 'https://www.hopetech.com/products/controls/handlebars/20r-carbon-handlebar/',
  'renthal-fatbar': 'https://www.renthal.com/mtb/fatbar',
  'raceface-turbine': 'https://www.raceface.com/collections/turbine/products/turbine-handlebar',
  'oneup-carbon': 'https://www.oneupcomponents.com/products/carbon-handlebar',
  'dmr-odub': 'https://dmrbikes.com/products/odub-handlebar',
  'burgtec-enduro': 'https://burgtec.co.uk/product/ride-wide-handlebar/',
  'burgtec-carbon': 'https://burgtec.co.uk/product/ride-wide-carbon-enduro-handlebar/',
  'title-ah1': 'https://titlemtb.com/products/ah1-handlebar',
  'deity-copperhead': 'https://www.deitycomponents.com/store/p8/blacklabel/handlebar/15mm.html',
  'deity-speedway': 'https://www.deitycomponents.com/speedway_carbon_handlebar_30mm.html',
  'odi-controls': 'https://www.odigrips.com/collections/mtb-grips-and-handlebars/products/elitelock-ongrips-2622',
  'chromag': 'https://chromagbikes.com/products/osx-handlebar'
};
// Direct product image files hosted by each component manufacturer.
const manufacturerProductImages = {
  'fox38': 'https://ridefox.com/cdn/shop/files/FOX38FS_1600x1600_9b90fc2e-20ca-459f-9076-871a9271f00d.png?v=1773762588&width=1600',
  'ohlins36': 'https://www.ohlins.com/storage/174B25D2112C1AF75440A1381272586D5CA6F8642E76B0BC84FB324AE4C71732/e466b85e8dba49098e089a4a1ab52c58/jpg/media/dc0460e40d7b4e35a279ee382c2dcd64/RXF36%20M3.jpg',
  'schwalbe-mary-betty': 'https://s3-fsn.scale.sc/schwalbe.public/prod-sde/media/68/a9/bf/1784703929/hs447_schwalbe_magic-mary_radial_soft_standard.png_019c2ccc2cf0719ca7bf1609c93e8341.png?ts=1784703931',
  'schwalbe-wicked': 'https://s3-fsn.scale.sc/schwalbe.public/prod-sde/media/d9/be/3c/1787909094/hs614_schwalbe_wicked-will_speedgrip_standard.png_019ea36760377343b396a43bd88984b6.png?ts=1787909214',
  'continental-kryptotal': 'https://www.continental-tires.com/adobe/dynamicmedia/deliver/dm-aid--305a6c1b-ed5b-4b43-8bf0-a069ff6726f7/Continental_Kryptotal-Fr_ProductPicture_30.png?width=600',
  'maxxis-assegai': 'https://www.maxxis.com/us/wp-content/uploads/sites/13/2021/01/Assegai_Camera_1.jpg',
  'maxxis-minion': 'https://www.maxxis.com/us/wp-content/uploads/sites/13/2021/01/MinionDHF_Camera_1.jpg',
  'box-shifter': 'https://boxcomponents.com/cdn/shop/files/BX-SH3-P9A_01_c4078545-2e53-4e18-a4c2-42e6ae3d1c71.png?v=1745300746&width=600',
  'nx-rd': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/derailleurs---rear/derailleurs---rear/rd-nx-1-b1/productassets_rd-nx-1-b1_fg/am-rd-nx-eagle-c-side.png',
  'gx-rd': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/derailleurs---rear/derailleurs---rear/rd-gx-1-b2/cblacksides.png?w=1000',
  'xg1275': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/cassettes/cassettes/cs-xg-1275-b1/cblacksides.png?w=1000',
  'pg1230': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/cassettes/cassettes/cs-pg-1230-a1/blacksidel.jpg?w=1000',
  'sram-nx-chain': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/chain-connectors/chains/cn-eagl-nx-a1/productassets_cn-eagl-nx-a1_fg/cn-nx-eagle-126link-pwr-lck-12sp-1pc-c-side-h.png',
  'sram-gx-chain': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/chain-connectors/chains/cn-eagl-gx-a1/csilversideh.png?w=1000',
  'sram-nx-crank': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/cranksets/cranksets/fc-nx-1-c1/dub32t175mmblacksidel.jpg?w=1000',
  'sram-gx-crank': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/cranksets/cranksets/fc-gx-1-c1/c32tblacksideh2.png?w=1000',
  'sram-maven-ultimate': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/brakes---disc/brakes---disc/db-maven-ultimate-b1/productassets_db-mvn-ult-b1_fg/db-mvn-ult-car-sin-clra-dir-650-c-lever-3q.png',
  'sram-maven-silver': 'https://www.sram.com/globalassets/image-hierarchy/sram-product-root-images/brakes---disc/brakes---disc/db-maven-silver-b1/productassets_db-mvn-slv-b1_fg/db-mvn-slv-sj-org-bka-dir-1850-c-lever-3q.png',
  'formula-cura4': 'https://www.rideformula.com/wp-content/uploads/2018/05/collage-cura-4-orange-on-white.jpg',
  'magura-mt7': 'https://magura.com/wp-content/uploads/2025/10/mt7-pro-magura.png',
  'deity-copperhead': 'https://www.deitycomponents.com/uploads/1/6/0/8/16089364/s845117087620871927_p8_i1_w640.jpeg',
  'deity-speedway': 'https://www.deitycomponents.com/uploads/1/6/0/8/16089364/1-deity-speedway-30-handlebar-bronze_orig.jpg',
  'burgtec-carbon': 'https://burgtec.co.uk/wp-content/uploads/4422-1.webp',
  'hope-f22': 'https://www.hopetech.com/_repository/file/1/Resize/Images/f22_3_1.jpg',
  'hope-evo': 'https://www.hopetech.com/_repository/1/inline/EVO_exploded_studio_002.jpg',
  'garbaruk-cassette': 'https://global.garbaruk.com/web/image/product.product/2250/image_1024/%5BCASSETTE%2012SP%20SHIMANO%20HG%2011-52T%20Black%5D%2012-speed%20MTB%20cassette%20%28Shimano%20HG%20freehub%29%20%28Black%29?unique=f8e2c3c'
};
const companyHosts = ['hopetech.com', 'shimano.com', 'maxxis.com', 'schwalbe.com', 'continental-tires.com', 'michelin.com', 'pirelli.com', 'trekbikes.com', 'dtswiss.com', 'sram.com', 'microshift.com', 'boxcomponents.com', 'sunrace.com', 'garbaruk.com', 'kmcchain.com', 'connexchain.com', 'raceface.com', 'ethirteen.com', 'ridefox.com', 'ohlins.com', 'marzocchi.com', 'trpcycling.com', 'magura.com', 'hayesbicycle.com', 'rideformula.com', 'deitycomponents.com', 'dmrbikes.com', 'renthal.com', 'oneupcomponents.com', 'burgtec.co.uk', 'titlemtb.com', 'chromagbikes.com', 'odigrips.com'];
const noExactPhotoIds = new Set([
  'deore-m6100-set', 'xt-m8100-set', 'gx-eagle-set', 'gx-transmission-set', 'adventx-set'
]);
const exactPhotoNotes = {
  'hope-35': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'burgtec-enduro': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'burgtec-carbon': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'deity-copperhead': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'deity-speedway': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'dmr-odub': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'renthal-fatbar': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'raceface-turbine': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'oneup-carbon': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'sram-descendant': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'title-ah1': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'chromag': 'EXACT BAR SHOWN · OTHER SET PARTS NOT SHOWN',
  'odi-controls': 'EXACT GRIP SHOWN · BAR-ENDS NOT SHOWN'
};
function officialPageFor(option, categoryId) {
  const shimanoWheelModels = { 'shimano-xt': 'WH-M8120-TL-F15-B-29', 'shimano-deore': 'WH-MT620-TL-F15-B-29' };
  const shimanoBrakeModels = { 'shimano-xtr': 'BR-M9220', 'shimano-xt': 'BR-M8120', 'shimano-slx': 'BR-M7120', 'shimano-deore': 'BR-M6120' };
  if (categoryId === 'wheels' && shimanoWheelModels[option.id]) return `https://bike.shimano.com/en-NA/products/components/pdp.P-${shimanoWheelModels[option.id]}.html`;
  if (categoryId === 'brakes' && shimanoBrakeModels[option.id]) return `https://bike.shimano.com/en-NA/products/components/pdp.P-${shimanoBrakeModels[option.id]}.html`;
  if (officialImagePages[option.id]) return officialImagePages[option.id];
  if (noExactPhotoIds.has(option.id)) return null;
  const shimanoModels = {
    'shimano-xtr': 'BR-M9220', 'shimano-xt': 'BR-M8120', 'shimano-slx': 'BR-M7120', 'shimano-deore': 'BR-M6120',
    'rd-m6100': 'RD-M6100-SGS', 'rd-m7100': 'RD-M7100-SGS', 'rd-m8100': 'RD-M8100-SGS',
    'sl-m6100': 'SL-M6100-R', 'sl-m7100': 'SL-M7100-R', 'sl-m8100': 'SL-M8100-R',
    'cs-m6100': 'CS-M6100-12', 'cs-m7100': 'CS-M7100-12', 'cs-m8100': 'CS-M8100-12',
    'cn-m6100': 'CN-M6100', 'cn-m7100': 'CN-M7100',
    'fc-m6100': 'FC-M6100-1', 'fc-m7100': 'FC-M7100-1', 'fc-m8100': 'FC-M8100-1'
  };
  if (shimanoModels[option.id]) return `https://bike.shimano.com/en-NA/products/components/pdp.P-${shimanoModels[option.id]}.html`;
  if (!option.url) return null;
  try {
    const productUrl = new URL(option.url);
    const host = productUrl.hostname.replace(/^www\./, '');
    const path = productUrl.pathname.toLowerCase();
    const looksLikeProductPage = /\/products?\/[^/?]+|\/p\/\d+|\/product\/\d+|\.html?$/.test(path);
    const isCompanyPage = companyHosts.some(company => host === company || host.endsWith(`.${company}`));
    return looksLikeProductPage && isCompanyPage ? productUrl.href : null;
  } catch { return null; }
}
function productPageImage(productUrl) {
  if (!productUrl) return null;
  return `https://api.microlink.io/?url=${encodeURIComponent(productUrl)}&embed=image.url`;
}
function loadBasketSelections() {
  try {
    const saved = JSON.parse(localStorage.getItem('mtb-bike-basket') || 'null');
    if (!saved || typeof saved !== 'object') return { ...defaultSelections };
    return Object.fromEntries(Object.entries(defaultSelections).map(([categoryId, fallback]) => {
      const category = categories.find(item => item.id === categoryId);
      const candidate = saved[categoryId];
      return [categoryId, category?.options.some(option => option.id === candidate) ? candidate : fallback];
    }));
  } catch { return { ...defaultSelections }; }
}
let selections = loadBasketSelections();
let previewSelection = { categoryId: 'frame', optionId: 'roscoe' };
let activeCategory = 'frame';
const $ = (selector) => document.querySelector(selector);
function visibleCategories() {
  return categories.filter(cat => {
    if (cat.id === 'shock' && selections.frame === 'roscoe') return false;
    if (['derailleur', 'shifter', 'cassette', 'chain', 'cranks'].includes(cat.id) && selections.drivetrain !== 'custom') return false;
    return true;
  });
}

function renderCategories() {
  $('#categoryList').innerHTML = visibleCategories().map(cat => {
    const selected = selections[cat.id] ? '<i class="tab-selected">✓</i>' : '';
    return `<button class="category-tab ${activeCategory === cat.id ? 'active' : ''}" role="tab" aria-selected="${activeCategory === cat.id}" data-category="${cat.id}"><span class="tab-icon">${cat.icon}${selected}</span><span>${cat.name.toUpperCase()}</span></button>`;
  }).join('');
  document.querySelectorAll('.category-tab').forEach(tab => tab.addEventListener('click', () => { activeCategory = tab.dataset.category; renderOptions(); renderCategories(); }));
  document.querySelector('.category-tab.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function renderOptions() {
  const shownCategories = visibleCategories();
  const cat = shownCategories.find(item => item.id === activeCategory) || shownCategories[0];
  activeCategory = cat.id;
  const index = shownCategories.indexOf(cat);
  $('#selectionIndex').textContent = String(index + 1).padStart(2, '0');
  $('#categoryTitle').textContent = cat.name;
  $('#categoryMeta').textContent = cat.id === 'frame' ? `${cat.options.length} FRAMESETS` : (['derailleur', 'shifter', 'cassette', 'chain', 'cranks'].includes(cat.id) ? `${cat.options.length} OPTIONS · CHECK FIT` : `${cat.options.length} OPTIONS`);
  $('#optionList').innerHTML = cat.options.map(option => {
    const selected = selections[cat.id] === option.id;
    const imagePage = officialPageFor(option, cat.id);
    const image = option.image || manufacturerProductImages[option.id] || (imagePage ? productPageImage(imagePage) : null);
    const picture = cat.id === 'frame' && image
      ? `<img class="bike-thumb" src="${image}" alt="${option.name} frame photo" loading="lazy"><span class="bike-info"><span class="option-name">${option.name}</span><span class="option-detail">${option.detail}</span><span class="photo-credit">${option.maker || 'OFFICIAL'} FRAMESET PHOTO</span></span>`
      : `<span><span class="option-name">${option.name}</span><span class="option-detail">${option.detail}</span></span>`;
    const priceLabel = cat.id === 'frame'
      ? (Number.isFinite(option.price) ? `Frame £${option.price.toLocaleString('en-GB')}` : 'Check current price')
      : (Number.isFinite(option.price)
        ? ((cat.id === 'fork' || cat.id === 'shock') && option.url ? `${cat.id === 'fork' ? 'Fork' : 'Shock'} £${option.price.toLocaleString('en-GB')}` : (option.price ? `+£${option.price.toLocaleString('en-GB')}` : 'Included'))
        : 'Check current price');
    const shopLink = shopLinkFor(option, cat.id);
    return `<div class="option-wrap"><button class="option-card ${cat.id === 'frame' && image ? 'frame-card' : ''} ${selected ? 'selected' : ''}" data-option="${option.id}" aria-pressed="${selected}">${picture}<span class="option-price">${priceLabel}</span><span class="check">✓</span></button><a class="product-link" href="${shopLink.href}" target="_blank" rel="noopener noreferrer" aria-label="${shopLink.label.replace(' ↗', '')}: ${option.name}" title="${shopLink.label.replace(' ↗', '')}: ${option.name}">${shopLink.label}</a></div>`;
  }).join('');
  document.querySelectorAll('.bike-thumb').forEach(imageElement => {
    imageElement.addEventListener('error', () => {
      imageElement.onerror = null;
      imageElement.style.display = 'none';
      const photoCredit = imageElement.closest('.option-card')?.querySelector('.photo-credit');
      if (photoCredit) photoCredit.textContent = 'OFFICIAL MODEL PHOTO UNAVAILABLE';
    });
  });
  document.querySelectorAll('.option-card').forEach(card => card.addEventListener('click', () => {
    selections[cat.id] = card.dataset.option;
    previewSelection = { categoryId: cat.id, optionId: card.dataset.option };
    if (cat.id === 'frame' && selections.frame === 'roscoe') selections.shock = null;
    if (cat.id === 'drivetrain' && selections.drivetrain !== 'custom') { selections.derailleur = null; selections.shifter = null; selections.cassette = null; selections.chain = null; selections.cranks = null; }
    renderOptions(); renderCategories(); updateBuild();
  }));
}
function updateBuild() {
  let total = 0, count = 0, unpricedCount = 0;
  const shownCategories = visibleCategories();
  shownCategories.forEach(cat => {
    const selected = cat.options.find(option => option.id === selections[cat.id]);
    if (selected) {
      if (Number.isFinite(selected.price)) total += selected.price;
      else unpricedCount++;
      count++;
    }
  });
  $('#totalPrice').textContent = `£${total.toLocaleString('en-GB')}${unpricedCount ? '*' : ''}`;
  $('#selectedCount').textContent = count;
  $('#progress').textContent = String(count).padStart(2, '0');
  $('#totalSteps').textContent = String(shownCategories.length).padStart(2, '0');
  $('#totalSelections').textContent = shownCategories.length;
  localStorage.setItem('mtb-bike-basket', JSON.stringify(selections));
  renderBasket();
  const frame = categories[0].options.find(item => item.id === selections.frame);
  const frameImage = $('#selectedFrameImage');
  const previewCategory = categories.find(item => item.id === previewSelection.categoryId);
  const previewItem = previewCategory?.options.find(item => item.id === previewSelection.optionId);
  const showingFrame = previewSelection.categoryId === 'frame';
  const fallbackImage = showingFrame ? componentIllustration('frame') : null;
  const imagePage = !previewItem ? null : officialPageFor(previewItem, previewSelection.categoryId);
  const referencePhoto = imagePage ? productPageImage(imagePage) : null;
  frameImage.dataset.fallback = '';
  frameImage.onerror = () => {
    frameImage.onerror = null;
    if (showingFrame && fallbackImage) {
      frameImage.src = fallbackImage;
      $('.photo-tag').textContent = 'FRAME PHOTO UNAVAILABLE · ILLUSTRATION SHOWN';
      return;
    }
    frameImage.style.display = 'none';
    $('.photo-tag').textContent = 'OFFICIAL MODEL PHOTO UNAVAILABLE';
  };
  frameImage.style.display = 'block';
  const directManufacturerImage = previewItem ? manufacturerProductImages[previewItem.id] : null;
  if (showingFrame) frameImage.src = previewItem?.image || directManufacturerImage || referencePhoto || fallbackImage;
  else if (previewItem?.image || directManufacturerImage || referencePhoto) frameImage.src = previewItem?.image || directManufacturerImage || referencePhoto;
  else {
    frameImage.style.display = 'none';
    $('.photo-tag').textContent = 'NO COMPANY IMAGE FOR THIS ITEM';
  }
  frameImage.alt = showingFrame ? `${previewItem?.name || frame?.name} frame image` : `${previewItem?.name || 'Selected part'} component image`;
  $('.photo-tag').textContent = showingFrame
    ? `SELECTED FRAME · ${previewItem?.image || referencePhoto ? 'PRODUCT PHOTO' : 'ILLUSTRATION'}`
    : `SELECTED COMPONENT · ${previewCategory?.name.toUpperCase() || ''}${referencePhoto ? ' · PRODUCT PAGE PHOTO' : ' · NO EXACT PHOTO'}`;
  $('#bikeName').childNodes[0].textContent = showingFrame ? `${previewItem?.name || frame?.name} ` : `${previewItem?.name || 'Selected component'} `;
  $('#typeTag').textContent = 'MTB';
  $('#bikeName').childNodes[0].textContent = frame ? frame.name : 'Custom MTB ';
  $('#photoLabel').innerHTML = showingFrame ? (count === 1 ? 'FRAME ONLY <span>·</span> ADD PARTS TO BUILD' : 'FRAME + SELECTED PARTS') : 'PART SELECTED <span>·</span> CLICK ANOTHER OPTION TO PREVIEW';
  const wheel = categories.find(cat => cat.id === 'wheels').options.find(item => item.id === selections.wheels);
  const tyres = categories.find(cat => cat.id === 'tyres').options.find(item => item.id === selections.tyres);
  $('#wheelCaption').textContent = [wheel && wheel.name, tyres && tyres.name].filter(Boolean).join(' · ') || 'Choose wheels & tyres';
  $('#saveMessage').textContent = unpricedCount
    ? `* Total excludes ${unpricedCount} item${unpricedCount === 1 ? '' : 's'} with no listed price.`
    : count === shownCategories.length ? 'Complete build · total is an estimate.' : `${shownCategories.length - count} more ${shownCategories.length - count === 1 ? 'part' : 'parts'} · total is an estimate.`;
}
function renderBasket() {
  const selectedItems = categories.flatMap(category => {
    const option = category.options.find(item => item.id === selections[category.id]);
    return option ? [{ category, option }] : [];
  });
  const total = selectedItems.reduce((sum, item) => sum + (Number.isFinite(item.option.price) ? item.option.price : 0), 0);
  const unpriced = selectedItems.filter(item => !Number.isFinite(item.option.price)).length;
  $('#basketCount').textContent = selectedItems.length;
  $('#basketTotal').textContent = `£${total.toLocaleString('en-GB')}${unpriced ? '*' : ''}`;
  $('#basketItems').innerHTML = selectedItems.length ? selectedItems.map(({ category, option }) => {
    const price = Number.isFinite(option.price) ? `£${option.price.toLocaleString('en-GB')}` : 'Check price';
    const shop = shopLinkFor(option, category.id);
    return `<article class="basket-item"><div class="basket-item-main"><span class="basket-category">${category.name}</span><strong>${option.name}</strong><span class="basket-detail">${option.detail}</span></div><div class="basket-item-actions"><strong>${price}</strong><button class="basket-remove" data-remove-category="${category.id}" aria-label="Remove ${option.name}">Remove</button><a href="${shop.href}" target="_blank" rel="noopener noreferrer">${shop.label}</a></div></article>`;
  }).join('') : '<div class="basket-empty"><span>♧</span><strong>Your basket is empty</strong><p>Choose a frame or component to start building.</p></div>';
  $('#clearBasket').disabled = selectedItems.length === 0;
  document.querySelectorAll('.basket-remove').forEach(button => button.addEventListener('click', () => {
    selections[button.dataset.removeCategory] = null;
    if (previewSelection.categoryId === button.dataset.removeCategory) {
      const frame = categories.find(item => item.id === 'frame').options.find(item => item.id === selections.frame);
      previewSelection = { categoryId: 'frame', optionId: frame?.id || null };
    }
    renderCategories(); renderOptions(); updateBuild();
  }));
}
function resetBuild() {
  selections = { ...defaultSelections }; activeCategory = 'frame'; previewSelection = { categoryId: 'frame', optionId: 'roscoe' };
  renderCategories(); renderOptions(); updateBuild(); $('#saveMessage').textContent = 'Pick your parts. We’ll keep your build right here.';
}
$('#resetButton').addEventListener('click', resetBuild);
$('#resetTop').addEventListener('click', resetBuild);
$('#basketButton').addEventListener('click', () => $('#basketDialog').showModal());
$('#closeBasket').addEventListener('click', () => $('#basketDialog').close());
$('#basketDialog').addEventListener('click', event => { if (event.target === $('#basketDialog')) $('#basketDialog').close(); });
$('#clearBasket').addEventListener('click', () => {
  selections = Object.fromEntries(Object.keys(defaultSelections).map(categoryId => [categoryId, null]));
  activeCategory = 'frame'; previewSelection = { categoryId: 'frame', optionId: null };
  renderCategories(); renderOptions(); updateBuild();
});
$('#saveButton').addEventListener('click', () => {
  const build = { selections, total: $('#totalPrice').textContent, savedAt: new Date().toISOString() };
  localStorage.setItem('frame-bike-build', JSON.stringify(build));
  $('#saveMessage').textContent = 'Build saved on this device. Come back any time.';
  $('#saveButton').innerHTML = 'Build saved <span>✓</span>';
  setTimeout(() => { $('#saveButton').innerHTML = 'Save your build <span>↗</span>'; }, 1800);
});
renderCategories(); renderOptions(); updateBuild();
