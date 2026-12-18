開場星球素材包（AI 生成的 GLB 放這裡，重開遊戲就會自動用上；沒有的類別會用程式生成的形體）

檔名（每類最多 5 個，缺號沒關係）：
  planet_base.glb                     星球底座（一顆有起伏的球，不要放樹和房子；中心在原點）
  tree_01.glb ～ tree_05.glb           大樹（會放得超大、很多棵）
  mountain_01.glb ～ mountain_05.glb   大山（挑山區放 14 座左右，超大）
  house_01.glb ～ house_05.glb         小房子（放得超小，比樹小很多，圍成村莊）
  farm_01.glb ～ farm_05.glb           農田（一片一片，放在村莊旁邊）

規格：+Y 朝上；pivot 在底部中心；不要燈光、相機、地板；貼圖內嵌在 .glb；大小不用一致（程式會自動量）。
面數建議：樹、房子各 1～3 千面以內；山、星球底座 1～2 萬面。
程式：src/grade12/planetAssets.ts（讀檔、量大小）、src/grade12/planetIntro.ts（散佈、比例）。