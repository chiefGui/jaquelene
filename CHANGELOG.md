# Changelog

## [0.9.0](https://github.com/Jaquelene/jaquelene/compare/v0.8.0...v0.9.0) (2026-12-05)


### Features

* **app-shell:** drop the Back link in favor of the Campaigns button ([#261](https://github.com/Jaquelene/jaquelene/issues/261)) ([eac922d](https://github.com/Jaquelene/jaquelene/commit/eac922da2009c5d79ab4edcb8b8327be52ec351b))
* **assets:** a larger image picker with one Add menu for every image source ([#334](https://github.com/Jaquelene/jaquelene/issues/334)) ([3fcd952](https://github.com/Jaquelene/jaquelene/commit/3fcd952699d2af7aac1ca466f4cc42c01bd4efde))
* **assistant:** group chats under Needs You, Working and Everything Else ([#296](https://github.com/Jaquelene/jaquelene/issues/296)) ([ef74661](https://github.com/Jaquelene/jaquelene/commit/ef74661594e9371028057e667f0cb2285c78122f))
* **assistant:** hold the chat order while chats are selected ([#298](https://github.com/Jaquelene/jaquelene/issues/298)) ([5000621](https://github.com/Jaquelene/jaquelene/commit/5000621ffea012142af258c24b20b504d9d1a4d9))
* **assistant:** let the assistant read, create and edit scenarios ([#285](https://github.com/Jaquelene/jaquelene/issues/285)) ([7ae82dd](https://github.com/Jaquelene/jaquelene/commit/7ae82ddc1a355156f005c0398ad8d7b3c4d29f33))
* **assistant:** mark chats that are working or need your OK ([#290](https://github.com/Jaquelene/jaquelene/issues/290)) ([8abacc2](https://github.com/Jaquelene/jaquelene/commit/8abacc210c0472ea4a37e6f16ebc20104127b856))
* **assistant:** mark chats whose last reply failed ([#292](https://github.com/Jaquelene/jaquelene/issues/292)) ([6134e1c](https://github.com/Jaquelene/jaquelene/commit/6134e1c4fb1477628ce38b8a576ce85653f91f6d))
* **campaigns:** let the narrator read documents linked from the campaign's documents ([#299](https://github.com/Jaquelene/jaquelene/issues/299)) ([81e78cd](https://github.com/Jaquelene/jaquelene/commit/81e78cd122dc8af820a4e2f26cef6d04b5e379c1))
* **campaigns:** override settings per campaign from the side panel ([#330](https://github.com/Jaquelene/jaquelene/issues/330)) ([83e2578](https://github.com/Jaquelene/jaquelene/commit/83e2578f5c2c1b99d7c78fb81c4f0ce9b1ec06b1))
* **campaigns:** search transcripts by words through the message index ([#302](https://github.com/Jaquelene/jaquelene/issues/302)) ([aa9e82e](https://github.com/Jaquelene/jaquelene/commit/aa9e82e16c1532d9661a180e145e7e96f1c142ef))
* **campaigns:** split Campaigns and Scenarios into their own sections ([#347](https://github.com/Jaquelene/jaquelene/issues/347)) ([e20c0b6](https://github.com/Jaquelene/jaquelene/commit/e20c0b66735e10443fdadb979973fa95739c967c))
* **campaigns:** use a quill as the campaign icon ([#253](https://github.com/Jaquelene/jaquelene/issues/253)) ([bc32722](https://github.com/Jaquelene/jaquelene/commit/bc3272298f20681f5e8914484817ebe9e27d1ebb))
* **chats:** cut saved Claude and Codex sessions back on edits and regenerations ([#326](https://github.com/Jaquelene/jaquelene/issues/326)) ([eac363f](https://github.com/Jaquelene/jaquelene/commit/eac363fc4dac2633df968866ab52489e6e40759a))
* **chats:** distinct icons for waiting and failed steps ([#274](https://github.com/Jaquelene/jaquelene/issues/274)) ([882a515](https://github.com/Jaquelene/jaquelene/commit/882a5157d6a2de5a7b90bd33add526c78859fe54))
* **chats:** mark chats with replies you haven't seen ([#294](https://github.com/Jaquelene/jaquelene/issues/294)) ([365c828](https://github.com/Jaquelene/jaquelene/commit/365c8286edc119949439f24a53a8720fbc663d0b))
* **chats:** quote every name in step labels ([#277](https://github.com/Jaquelene/jaquelene/issues/277)) ([b77df76](https://github.com/Jaquelene/jaquelene/commit/b77df769b1479005a0a48a7d384d1b9d9ad39043))
* **chats:** resume saved Claude and Codex sessions after restarts ([#325](https://github.com/Jaquelene/jaquelene/issues/325)) ([132692a](https://github.com/Jaquelene/jaquelene/commit/132692a3188afe374801949729023f1daf5020b0))
* **chats:** show a step as waiting only while its approval is pending ([#275](https://github.com/Jaquelene/jaquelene/issues/275)) ([d5a9165](https://github.com/Jaquelene/jaquelene/commit/d5a916589a920637986b61efa2f915ee0c8a92f9))
* **chats:** Starlight-style step lines with a hover chevron ([#266](https://github.com/Jaquelene/jaquelene/issues/266)) ([96b388b](https://github.com/Jaquelene/jaquelene/commit/96b388b5ea9dd768d62c797383c26b1f7a45f2d2))
* **chats:** tell interrupted replies apart from ones you stopped ([#295](https://github.com/Jaquelene/jaquelene/issues/295)) ([9d20e37](https://github.com/Jaquelene/jaquelene/commit/9d20e37123e864899bf3b086bee89edc016cd227))
* **command-palette:** show folders, documents and images in one Files group ([#370](https://github.com/Jaquelene/jaquelene/issues/370)) ([3fc6d90](https://github.com/Jaquelene/jaquelene/commit/3fc6d9062a77a9cb6edc7ebc9d028695f6f332bc))
* **compaction:** compact assistant chats automatically and keep compaction settings for campaigns ([#321](https://github.com/Jaquelene/jaquelene/issues/321)) ([4ea6009](https://github.com/Jaquelene/jaquelene/commit/4ea6009f005e1d41a9ff9f4099be70f740bb2c9a))
* **compaction:** compact at 50%, 75% or 90% of the model's context ([#278](https://github.com/Jaquelene/jaquelene/issues/278)) ([04be133](https://github.com/Jaquelene/jaquelene/commit/04be1333c469394c647440bfd4b43977b2dcf43b))
* **compaction:** count tokens at each model's measured rate ([#280](https://github.com/Jaquelene/jaquelene/issues/280)) ([e9f0bf6](https://github.com/Jaquelene/jaquelene/commit/e9f0bf66cd84ebd5d9e2a0dc7b1bb4dfc21c43d8))
* **compaction:** remember a dismissed offer until the next break ([#265](https://github.com/Jaquelene/jaquelene/issues/265)) ([e8aaa23](https://github.com/Jaquelene/jaquelene/commit/e8aaa23d3e5ce0a9932df5a21b717df47f0642a3))
* **compaction:** show what each compaction cost ([#260](https://github.com/Jaquelene/jaquelene/issues/260)) ([eef8479](https://github.com/Jaquelene/jaquelene/commit/eef847954f67b5506ce3e33abb760b4f501e4dcc))
* **dialogs:** dim the close row's back icon like other back buttons ([#356](https://github.com/Jaquelene/jaquelene/issues/356)) ([8079f2c](https://github.com/Jaquelene/jaquelene/commit/8079f2c8952f0138dc975175d4432eb83a009aa5))
* **dialogs:** name the result in the name dialog's action ([#359](https://github.com/Jaquelene/jaquelene/issues/359)) ([61db47e](https://github.com/Jaquelene/jaquelene/commit/61db47e35054a07cbe2e4b0bd3674b2351199756))
* **disk:** count documents, images and folders in one Files row ([#371](https://github.com/Jaquelene/jaquelene/issues/371)) ([e812e95](https://github.com/Jaquelene/jaquelene/commit/e812e9583d1c50cd5824f22338e3ffe74d042328))
* **files:** browse documents, images and nested folders in one grid ([#369](https://github.com/Jaquelene/jaquelene/issues/369)) ([67b376e](https://github.com/Jaquelene/jaquelene/commit/67b376e661f8e0d4a71a97f2d8632a45a5a9090f))
* **files:** filter images by source and stop counting generation as chat use ([#350](https://github.com/Jaquelene/jaquelene/issues/350)) ([4bcc1e1](https://github.com/Jaquelene/jaquelene/commit/4bcc1e1d5f7a2a6e210deba16dcc750fce0ffbfa))
* **files:** give each file shared thumbnails and show them in the command palette ([#297](https://github.com/Jaquelene/jaquelene/issues/297)) ([be2d4b2](https://github.com/Jaquelene/jaquelene/commit/be2d4b2af390c368ac1d2f47a7a08cb09bb95799))
* **files:** give the assistant one set of tools to search and read any file ([#367](https://github.com/Jaquelene/jaquelene/issues/367)) ([0f2ee5f](https://github.com/Jaquelene/jaquelene/commit/0f2ee5f2fa7c197cf3aa9259265c4ca16f283c06))
* **files:** keep your search, filters and place when returning to Files ([#305](https://github.com/Jaquelene/jaquelene/issues/305)) ([4409fc9](https://github.com/Jaquelene/jaquelene/commit/4409fc93ac1f41926f4a47dd7d5fdf0b95f3060c))
* **files:** record and show where each generated image came from ([#354](https://github.com/Jaquelene/jaquelene/issues/354)) ([2c9b6a7](https://github.com/Jaquelene/jaquelene/commit/2c9b6a77918db09738df336538522a0df9708fa3))
* **files:** remove the search field from Files ([#352](https://github.com/Jaquelene/jaquelene/issues/352)) ([e39a765](https://github.com/Jaquelene/jaquelene/commit/e39a7658a52e79ecc364ad2fb11263f79dbffd08))
* **files:** rename a file from its page ([#307](https://github.com/Jaquelene/jaquelene/issues/307)) ([d905cf4](https://github.com/Jaquelene/jaquelene/commit/d905cf451a0060406cc6c05c15cad8691e25a9f6))
* **files:** select the name before its extension when renaming a file ([#361](https://github.com/Jaquelene/jaquelene/issues/361)) ([3838c08](https://github.com/Jaquelene/jaquelene/commit/3838c08e03eccc99014ac9f36b5563fd5a7b4e92))
* **images:** choose one image model for every chat in Settings ([#344](https://github.com/Jaquelene/jaquelene/issues/344)) ([e70fef6](https://github.com/Jaquelene/jaquelene/commit/e70fef60df174d6367dcb6fc58057271427f0044))
* **images:** load far enough to reveal a new import ([#256](https://github.com/Jaquelene/jaquelene/issues/256)) ([979b8e9](https://github.com/Jaquelene/jaquelene/commit/979b8e927cad74481f79487b904129df2ffda90f))
* **images:** movable floating bar for selected images ([#258](https://github.com/Jaquelene/jaquelene/issues/258)) ([51ef6c8](https://github.com/Jaquelene/jaquelene/commit/51ef6c842ed41bd8a1c6b5a30682b58deecf7203))
* **images:** rename the selected image with F2 ([#276](https://github.com/Jaquelene/jaquelene/issues/276)) ([ce928ec](https://github.com/Jaquelene/jaquelene/commit/ce928ec554739e0800493ec847b415ce255cfcc6))
* **images:** select all matching images, not just loaded ones ([#252](https://github.com/Jaquelene/jaquelene/issues/252)) ([8703dfc](https://github.com/Jaquelene/jaquelene/commit/8703dfc715e2b2f61245d3bc374adb627e1681de))
* **images:** start an Assistant image chat from the picker and Files ([#348](https://github.com/Jaquelene/jaquelene/issues/348)) ([921195f](https://github.com/Jaquelene/jaquelene/commit/921195f187dc99cc17c673aa2b4543a13000b110))
* **items:** rename documents, scenarios, campaigns and chats from menus and F2 ([#328](https://github.com/Jaquelene/jaquelene/issues/328)) ([7a6c3d7](https://github.com/Jaquelene/jaquelene/commit/7a6c3d7d09f91a8d6db9eb0903c790cca04530e7))
* **providers:** learn Claude and Codex context windows from their replies ([#327](https://github.com/Jaquelene/jaquelene/issues/327)) ([427ebd2](https://github.com/Jaquelene/jaquelene/commit/427ebd2b2234266ab08b24fa8825442db3894e57))
* **renderer:** Esc dismisses the most recent layer ([#267](https://github.com/Jaquelene/jaquelene/issues/267)) ([6e5cc99](https://github.com/Jaquelene/jaquelene/commit/6e5cc994385ea038fd3e0301fc2b467bb3082827))
* **scenarios:** a dedicated scenario page with a sidebar and a page per part ([#323](https://github.com/Jaquelene/jaquelene/issues/323)) ([032feb3](https://github.com/Jaquelene/jaquelene/commit/032feb369b64a8f8b7d526adf4233ae907a2dccf))
* **scenarios:** cover, banner and icon artwork with generated placeholders ([#306](https://github.com/Jaquelene/jaquelene/issues/306)) ([d00dba1](https://github.com/Jaquelene/jaquelene/commit/d00dba141177686973d7cba9660e8d40b0cb6b2c))
* **scenarios:** delete a scenario's own pieces along with it ([#338](https://github.com/Jaquelene/jaquelene/issues/338)) ([d0f1a13](https://github.com/Jaquelene/jaquelene/commit/d0f1a13defb4d2821e15cd9e09d05735afb0fc85))
* **scenarios:** duplicate a scenario with its own pieces ([#342](https://github.com/Jaquelene/jaquelene/issues/342)) ([f2a27f1](https://github.com/Jaquelene/jaquelene/commit/f2a27f1811b431505da3f13b81b79ec5e82f2741))
* **scenarios:** file pieces under their scenario and show shared pieces ([#331](https://github.com/Jaquelene/jaquelene/issues/331)) ([98612d4](https://github.com/Jaquelene/jaquelene/commit/98612d46b30c50524cf13d4471ffe66be960a11e))
* **scenarios:** give covers to scenarios instead of campaigns ([#283](https://github.com/Jaquelene/jaquelene/issues/283)) ([9846e06](https://github.com/Jaquelene/jaquelene/commit/9846e06e89347fdbc188d6095a320ec8be5d007d))
* **scenarios:** start campaigns from reusable scenarios ([#282](https://github.com/Jaquelene/jaquelene/issues/282)) ([7456d08](https://github.com/Jaquelene/jaquelene/commit/7456d08510a6ae3f2d770c03dc9e7ae5e9ad5871))
* **search:** find files and scenarios from the command palette ([#291](https://github.com/Jaquelene/jaquelene/issues/291)) ([9b75350](https://github.com/Jaquelene/jaquelene/commit/9b75350930e27a6cc5374b8fed6bc459f4626c20))
* **search:** let the assistant search documents through the index ([#293](https://github.com/Jaquelene/jaquelene/issues/293)) ([6127f54](https://github.com/Jaquelene/jaquelene/commit/6127f542d25db6daebb34ff3dcfd8f7241307799))
* **search:** search the command palette through one database index ([#287](https://github.com/Jaquelene/jaquelene/issues/287)) ([1155c6a](https://github.com/Jaquelene/jaquelene/commit/1155c6adebf51afa9ba6812d46b7926b4ee0a1a5))
* **settings:** add a settings package that defines settings and resolves them through layers ([#315](https://github.com/Jaquelene/jaquelene/issues/315)) ([e749315](https://github.com/Jaquelene/jaquelene/commit/e7493157380d8223c61a540d7af7e500cecbfaf9))
* **settings:** give each provider its own page with where it's used and its usage ([#311](https://github.com/Jaquelene/jaquelene/issues/311)) ([67442e8](https://github.com/Jaquelene/jaquelene/commit/67442e895bdc21a504d6686b9f0032e606d4626c))
* **settings:** let campaigns override settings their scope accepts ([#324](https://github.com/Jaquelene/jaquelene/issues/324)) ([6a6bbaf](https://github.com/Jaquelene/jaquelene/commit/6a6bbafc4cb7bc8e40c6fb4f12114c91b27fd5d9))
* **settings:** move assistant access, theme, data retention and provider use onto the settings service ([#320](https://github.com/Jaquelene/jaquelene/issues/320)) ([575f11e](https://github.com/Jaquelene/jaquelene/commit/575f11ec59bb6ca7ac279f57023f8a37e2a45753))
* **settings:** move display settings onto the settings service ([#322](https://github.com/Jaquelene/jaquelene/issues/322)) ([340f206](https://github.com/Jaquelene/jaquelene/commit/340f20624ee34c4fad14a9a74c6089440aedbff5))
* **settings:** render settings through scopes and open campaign settings in the side pane ([#335](https://github.com/Jaquelene/jaquelene/issues/335)) ([1c7f5d5](https://github.com/Jaquelene/jaquelene/commit/1c7f5d573ac1702436b6642822619b97d5216464))
* **settings:** reset a global setting to its default from Settings ([#346](https://github.com/Jaquelene/jaquelene/issues/346)) ([bc52f9f](https://github.com/Jaquelene/jaquelene/commit/bc52f9f1ead1ce559e316333348fa9aab4e62f81))
* **settings:** slide and fade dependent settings in and out ([#300](https://github.com/Jaquelene/jaquelene/issues/300)) ([709aefc](https://github.com/Jaquelene/jaquelene/commit/709aefca8223108299cef28579f7fa6fb3347319))
* **settings:** store settings in one table behind one service ([#317](https://github.com/Jaquelene/jaquelene/issues/317)) ([55a03ee](https://github.com/Jaquelene/jaquelene/commit/55a03ee10e27fb8dc15166de46f6f78e2e60133d))
* **shelf:** make a scenario shelf the campaigns home ([#286](https://github.com/Jaquelene/jaquelene/issues/286)) ([5bc327e](https://github.com/Jaquelene/jaquelene/commit/5bc327e54e9219b555bd9cf1f0d9b7bfdb6a4cc7))
* **shelf:** scenario commands in the tile context menu ([#343](https://github.com/Jaquelene/jaquelene/issues/343)) ([41bb127](https://github.com/Jaquelene/jaquelene/commit/41bb1279430aafbe254557c288cf09d12db5e74c))
* **side-panel:** open pages inside their own card and remember collapsed cards ([#345](https://github.com/Jaquelene/jaquelene/issues/345)) ([3894a4b](https://github.com/Jaquelene/jaquelene/commit/3894a4b831ad572ef5593c1e64b69f9e62162150))
* **site:** scaffold an Astro site with a hello world page ([#357](https://github.com/Jaquelene/jaquelene/issues/357)) ([799ecc9](https://github.com/Jaquelene/jaquelene/commit/799ecc9f823ff652e59e4c9de31f9acd9098e3d3))
* **site:** serve on port 8321 ([#362](https://github.com/Jaquelene/jaquelene/issues/362)) ([aa5bb7b](https://github.com/Jaquelene/jaquelene/commit/aa5bb7ba9c7dcf7458e5ac8c5de3bfec68cc93b6))
* **ui:** clearer message placeholder and consistent empty results ([#340](https://github.com/Jaquelene/jaquelene/issues/340)) ([d3c275d](https://github.com/Jaquelene/jaquelene/commit/d3c275db7e60d1b81f5332e104f71bb3b966b6b8))
* **ui:** dim back icons below their labels ([#360](https://github.com/Jaquelene/jaquelene/issues/360)) ([6995962](https://github.com/Jaquelene/jaquelene/commit/6995962a70642a29a32e5f94c5db339abdbfa1fe))
* **ui:** raise the subtle color's opacity ([#363](https://github.com/Jaquelene/jaquelene/issues/363)) ([0bb660b](https://github.com/Jaquelene/jaquelene/commit/0bb660b6b0d42910b4faee2d39eb45c584c0d3aa))
* **ui:** share one empty state across documents, files and the image picker ([#337](https://github.com/Jaquelene/jaquelene/issues/337)) ([570b490](https://github.com/Jaquelene/jaquelene/commit/570b4902beb251823bdb091605e421f1f84bb50a))
* **ui:** time motion by distance and share the curve ([#308](https://github.com/Jaquelene/jaquelene/issues/308)) ([fbc8c40](https://github.com/Jaquelene/jaquelene/commit/fbc8c407c64dafd137ca1957ffa4dfcb79218665))
* **updater:** tidy the updates row and spin the check icon ([#257](https://github.com/Jaquelene/jaquelene/issues/257)) ([bf43a4b](https://github.com/Jaquelene/jaquelene/commit/bf43a4b5a03df2cf2d028a7e6e1b896f97fcec03))
* **usage:** break down cost into replies, compaction and images ([#255](https://github.com/Jaquelene/jaquelene/issues/255)) ([d236982](https://github.com/Jaquelene/jaquelene/commit/d236982ce6311bf47b7427f090ff8dc834bd4f0a))


### Bug Fixes

* **chats:** read context tokens from the whole thread on the backend ([#310](https://github.com/Jaquelene/jaquelene/issues/310)) ([11df991](https://github.com/Jaquelene/jaquelene/commit/11df9917b3b7f4356b12749d67095c130744f774))
* **chats:** wipe deleted messages from the message search index ([#301](https://github.com/Jaquelene/jaquelene/issues/301)) ([bb1f13f](https://github.com/Jaquelene/jaquelene/commit/bb1f13fb6c78b36aebea37dd968d59eecd70a8b8))
* **composer:** respect reduced motion in the tray and shell ([#262](https://github.com/Jaquelene/jaquelene/issues/262)) ([96d4ced](https://github.com/Jaquelene/jaquelene/commit/96d4cedfee218a0e8e56f675edb4d9eac7c472e7))
* **documents:** always show the text placeholder in an empty document ([#332](https://github.com/Jaquelene/jaquelene/issues/332)) ([642436d](https://github.com/Jaquelene/jaquelene/commit/642436dba9bf614fe199c02ace19dcb9e743a07c))
* **files:** use a square icon for the Square shape filter ([#351](https://github.com/Jaquelene/jaquelene/issues/351)) ([26f8d27](https://github.com/Jaquelene/jaquelene/commit/26f8d27662a1197902a39d946b0e65ba51c9b8f8))
* **search:** index documents as plain text from their owners ([#288](https://github.com/Jaquelene/jaquelene/issues/288)) ([ef40370](https://github.com/Jaquelene/jaquelene/commit/ef4037035899575f64018c3bf1bdb8ebd9f6cc15))
* **settings:** Automatic or Manual model settings and an Image generation page ([#355](https://github.com/Jaquelene/jaquelene/issues/355)) ([50e8d94](https://github.com/Jaquelene/jaquelene/commit/50e8d94b8a7369d11e75d2ccc9c3649e38282691))
* **storage:** give scenario artwork and settings migrations unique ids ([#319](https://github.com/Jaquelene/jaquelene/issues/319)) ([36edf73](https://github.com/Jaquelene/jaquelene/commit/36edf7376bbd28361a814ce4da5048952653cc7e))
* **ui:** render dialog actions as quiet as ghost buttons ([#353](https://github.com/Jaquelene/jaquelene/issues/353)) ([8a5bdab](https://github.com/Jaquelene/jaquelene/commit/8a5bdab420a74463abb2b056ba3c69a8a84e8569))
* **usage:** count subscription usage as included, not spent ([#270](https://github.com/Jaquelene/jaquelene/issues/270)) ([5729a2c](https://github.com/Jaquelene/jaquelene/commit/5729a2c5d438825eaf5727077413c697ef91605e))


### Performance Improvements

* **chats:** page transcripts and send only what changed ([#279](https://github.com/Jaquelene/jaquelene/issues/279)) ([4b2f176](https://github.com/Jaquelene/jaquelene/commit/4b2f17619ddb03c1980b002530cd28480e6c15d7))
* **documents:** preload documents on hover and share one copy per document ([#268](https://github.com/Jaquelene/jaquelene/issues/268)) ([9b0a5ec](https://github.com/Jaquelene/jaquelene/commit/9b0a5eca98446d7eb31436e8404c5590e5ac2e6c))
* **navigation:** preload chats on hover and load each once ([#264](https://github.com/Jaquelene/jaquelene/issues/264)) ([8fdefe2](https://github.com/Jaquelene/jaquelene/commit/8fdefe25bd455c11bd0dcd464f8f1b245db06412))
* **navigation:** preload the library and new campaign pages on hover ([#272](https://github.com/Jaquelene/jaquelene/issues/272)) ([4cbae8b](https://github.com/Jaquelene/jaquelene/commit/4cbae8b71a75b909747345332ef264fbb9716ead))
* **storage:** wake per-chat feeds only for their own chat ([#312](https://github.com/Jaquelene/jaquelene/issues/312)) ([062b355](https://github.com/Jaquelene/jaquelene/commit/062b35514100d342b5efda0445596a95d5873737))

## [0.8.0](https://github.com/Jaquelene/jaquelene/compare/v0.7.0...v0.8.0) (2026-12-04)


### Features

* **app-shell:** open the last campaign instead of a home screen ([#243](https://github.com/Jaquelene/jaquelene/issues/243)) ([e39f37b](https://github.com/Jaquelene/jaquelene/commit/e39f37b6d354083fca78a2294a8c93bd21a65052))
* **app:** log each backend crash once ([#242](https://github.com/Jaquelene/jaquelene/issues/242)) ([9d6508b](https://github.com/Jaquelene/jaquelene/commit/9d6508b1309b6528de74564a4edf388cd64429dc))
* **app:** show an error with retry when live data stops loading ([#213](https://github.com/Jaquelene/jaquelene/issues/213)) ([b49b998](https://github.com/Jaquelene/jaquelene/commit/b49b9988e148431420f7d7ae87498f556b648678))
* **app:** write interface errors to the main log ([#234](https://github.com/Jaquelene/jaquelene/issues/234)) ([f9a2fe3](https://github.com/Jaquelene/jaquelene/commit/f9a2fe32279fc5e63141c0ca0fea66ab8cab12f4))
* **assistant:** tell the user when the assistant's edits stop showing ([#215](https://github.com/Jaquelene/jaquelene/issues/215)) ([4091dff](https://github.com/Jaquelene/jaquelene/commit/4091dffdede23fca5a73a3550cd01cbff12b8484))
* **campaigns:** spotlight the open campaign with its cover in the sidebar ([#250](https://github.com/Jaquelene/jaquelene/issues/250)) ([9d1502a](https://github.com/Jaquelene/jaquelene/commit/9d1502ac148335c4ba7e0a3f1825f25cd36ca014))
* **chats:** attach images to assistant chat messages ([#207](https://github.com/Jaquelene/jaquelene/issues/207)) ([19e3456](https://github.com/Jaquelene/jaquelene/commit/19e3456efd82174d96211cb9184bc532cba06b43))
* **chats:** keep attached images in drafts, send images without text, and number them ([#225](https://github.com/Jaquelene/jaquelene/issues/225)) ([fd47ee4](https://github.com/Jaquelene/jaquelene/commit/fd47ee491f29f8a0cd07df87e27d1ea2efa4773c))
* **chats:** share mentioned documents as snapshots on the message instead of campaign copies ([#208](https://github.com/Jaquelene/jaquelene/issues/208)) ([c83d100](https://github.com/Jaquelene/jaquelene/commit/c83d1008adf70bad20cd913aabf05f5d7319dc12))
* **chats:** show an image edit's reference images ([#237](https://github.com/Jaquelene/jaquelene/issues/237)) ([1045edd](https://github.com/Jaquelene/jaquelene/commit/1045edd486d1adbc58febb65220b5d03b708357d))
* **chats:** show mentions the model already had as muted chips ([#241](https://github.com/Jaquelene/jaquelene/issues/241)) ([3aef7e4](https://github.com/Jaquelene/jaquelene/commit/3aef7e4eef32d0cef0dc237b098e75ee839c136b))
* **chats:** skip mentioned documents the model already sees unchanged ([#236](https://github.com/Jaquelene/jaquelene/issues/236)) ([148f61b](https://github.com/Jaquelene/jaquelene/commit/148f61bb4307ecb5fe00204d9981a38ce8495446))
* **chats:** store mentions the model already had on the message ([#246](https://github.com/Jaquelene/jaquelene/issues/246)) ([604376e](https://github.com/Jaquelene/jaquelene/commit/604376ec909f8108e79af692105e8855d48499ea))
* **command-palette:** expand collapsed documents and campaigns in place ([#240](https://github.com/Jaquelene/jaquelene/issues/240)) ([b912339](https://github.com/Jaquelene/jaquelene/commit/b912339505d3933da20a0c15912a43a428e3aa56))
* **command-palette:** list assistant chats before typing ([#249](https://github.com/Jaquelene/jaquelene/issues/249)) ([9eae813](https://github.com/Jaquelene/jaquelene/commit/9eae8131f5a1516dd9940fc386053996e3e9b8d5))
* **command-palette:** open a campaign-first search with Cmd+O ([#227](https://github.com/Jaquelene/jaquelene/issues/227)) ([5a870e5](https://github.com/Jaquelene/jaquelene/commit/5a870e5284ca17cad3e19e7a1876400690b085a2))
* **command-palette:** rank documents, campaigns and chats by recent visits ([#230](https://github.com/Jaquelene/jaquelene/issues/230)) ([c4f3033](https://github.com/Jaquelene/jaquelene/commit/c4f3033c72d62cac54f350ae68d5c0808b179092))
* **documents:** reload open documents when the assistant's edits resume ([#217](https://github.com/Jaquelene/jaquelene/issues/217)) ([84016fc](https://github.com/Jaquelene/jaquelene/commit/84016fc19ff601db72214c51dbaf7ae3fad12c7f))
* **images:** bigger tiles with Starlight's row fitting ([#239](https://github.com/Jaquelene/jaquelene/issues/239)) ([91d5baa](https://github.com/Jaquelene/jaquelene/commit/91d5baa183d71667a3402f1bf6c8588736ca868f))
* **images:** filter images by campaign ([#235](https://github.com/Jaquelene/jaquelene/issues/235)) ([19c1fdc](https://github.com/Jaquelene/jaquelene/commit/19c1fdc84c07edb5135dc36c5ec92bdf62b28065))
* **images:** load images as you scroll ([#251](https://github.com/Jaquelene/jaquelene/issues/251)) ([fa97383](https://github.com/Jaquelene/jaquelene/commit/fa9738317e7a78ae4173665385952e14d830f249))
* **images:** search the add-filter menu ([#232](https://github.com/Jaquelene/jaquelene/issues/232)) ([3bc4dcf](https://github.com/Jaquelene/jaquelene/commit/3bc4dcfdb02c776efcb012681de8ae975aece049))
* **images:** sort images by added, name or dimensions ([#247](https://github.com/Jaquelene/jaquelene/issues/247)) ([3563e3f](https://github.com/Jaquelene/jaquelene/commit/3563e3f3801e39964faa17ec559d399095843929))
* **images:** Starlight-style filters, header search, roomier grid, empty-state actions ([#214](https://github.com/Jaquelene/jaquelene/issues/214)) ([a4b6b6d](https://github.com/Jaquelene/jaquelene/commit/a4b6b6dbc929062cce861b1f0f77e660f0b76eba))
* **lint:** reject typed queries whatever the client is called ([#245](https://github.com/Jaquelene/jaquelene/issues/245)) ([779609b](https://github.com/Jaquelene/jaquelene/commit/779609b4752cb652d347ebde3584ede45b997489))
* **menu:** list the command palette shortcuts in the app menu ([#244](https://github.com/Jaquelene/jaquelene/issues/244)) ([95ad045](https://github.com/Jaquelene/jaquelene/commit/95ad04596998e1c1469b6877a3b9be4840eb11c7))
* **settings:** give campaigns and the assistant their own providers and settings ([#216](https://github.com/Jaquelene/jaquelene/issues/216)) ([8c5c441](https://github.com/Jaquelene/jaquelene/commit/8c5c44175795c868dbbadc00f6114b8241a8dc96))
* **storage:** decode raw query rows with checked schemas ([#224](https://github.com/Jaquelene/jaquelene/issues/224)) ([69a0bb2](https://github.com/Jaquelene/jaquelene/commit/69a0bb2067d67b09d23e39022bc84f548ddb3cbb))
* **storage:** reject snake_case result columns at compile time ([#219](https://github.com/Jaquelene/jaquelene/issues/219)) ([cea4edf](https://github.com/Jaquelene/jaquelene/commit/cea4edf77dec8749f3e5d3bf722fe0f659cba34c))


### Bug Fixes

* **agent:** reopen a document's agent thread instead of a blank pane ([#210](https://github.com/Jaquelene/jaquelene/issues/210)) ([e3259bd](https://github.com/Jaquelene/jaquelene/commit/e3259bd3fb7c8e5ca735c3ed3bdb6bc27e0fd852))
* **app:** stop walking an error's causes when they loop ([#248](https://github.com/Jaquelene/jaquelene/issues/248)) ([38452e6](https://github.com/Jaquelene/jaquelene/commit/38452e6d3d375c4e0e3940626cd4cbd8fcf70d6f))
* **documents:** keep the assistant's edits out of undo history ([#229](https://github.com/Jaquelene/jaquelene/issues/229)) ([bf93c92](https://github.com/Jaquelene/jaquelene/commit/bf93c92b684f9c5c865999928b832b76093d2fac))
* **documents:** show the assistant's edits without saving them back ([#226](https://github.com/Jaquelene/jaquelene/issues/226)) ([462af75](https://github.com/Jaquelene/jaquelene/commit/462af75d620e0c754b5c33d593600f77fd655acb))
* **models:** keep blank capability slots out of sight ([#220](https://github.com/Jaquelene/jaquelene/issues/220)) ([994fc9c](https://github.com/Jaquelene/jaquelene/commit/994fc9c54dc9aa9eb7256f51fad35c66ef5476d2))
* **visits:** forget visits to deleted documents and chats ([#233](https://github.com/Jaquelene/jaquelene/issues/233)) ([6876a21](https://github.com/Jaquelene/jaquelene/commit/6876a211f658ec00405ed430cc98c87ea5bb59cf))

## [0.7.0](https://github.com/Jaquelene/jaquelene/compare/v0.6.0...v0.7.0) (2026-12-03)


### Features

* **agent:** hide a chat's age while it's replying ([#206](https://github.com/Jaquelene/jaquelene/issues/206)) ([43755d3](https://github.com/Jaquelene/jaquelene/commit/43755d3c07ad6733793bf18d475745961a585f33))
* **agent:** let the agent look at the user's images ([#204](https://github.com/Jaquelene/jaquelene/issues/204)) ([9e234a1](https://github.com/Jaquelene/jaquelene/commit/9e234a18920cb97e1dab76bc09cb3e4552491f32))
* **agent:** let the agent see the images it makes and edit from reference images ([#195](https://github.com/Jaquelene/jaquelene/issues/195)) ([af413e2](https://github.com/Jaquelene/jaquelene/commit/af413e2d7d192b4f5038e0b3364354653732194c))
* **chats:** date a chat by when its last reply ended ([#200](https://github.com/Jaquelene/jaquelene/issues/200)) ([f9513c9](https://github.com/Jaquelene/jaquelene/commit/f9513c9093f1e850a32c2371232b0e1f6bc733fd))
* **chats:** start new Claude and Codex sessions from a compacted chat ([#194](https://github.com/Jaquelene/jaquelene/issues/194)) ([5bf1a7a](https://github.com/Jaquelene/jaquelene/commit/5bf1a7a19dc06cfcd19db52b2cf8d36aca681546))
* **documents:** name the campaigns a document narrates before deleting it ([#185](https://github.com/Jaquelene/jaquelene/issues/185)) ([bc832ba](https://github.com/Jaquelene/jaquelene/commit/bc832ba659c4230d89792163689b85bd8c43a40c))
* **images:** count shown and selected images in a footer with Delete ([#184](https://github.com/Jaquelene/jaquelene/issues/184)) ([25d16b1](https://github.com/Jaquelene/jaquelene/commit/25d16b1717c00bf360600c1e3e46c0f75394c2ba))
* **images:** open the picker scrolled to the current image ([#203](https://github.com/Jaquelene/jaquelene/issues/203)) ([4b6d0e1](https://github.com/Jaquelene/jaquelene/commit/4b6d0e1c10625f4b86df1569123815797958595c))
* **images:** reveal images imported from the sidebar ([#198](https://github.com/Jaquelene/jaquelene/issues/198)) ([cfce16b](https://github.com/Jaquelene/jaquelene/commit/cfce16b898d8faf4f936626cb5d019286a95246e))
* **images:** select several images at once ([#177](https://github.com/Jaquelene/jaquelene/issues/177)) ([0f913ca](https://github.com/Jaquelene/jaquelene/commit/0f913ca9b4ae3b379265ecf38804213e3364cc07))
* **images:** select, focus and scroll to added images ([#192](https://github.com/Jaquelene/jaquelene/issues/192)) ([33f8c68](https://github.com/Jaquelene/jaquelene/commit/33f8c68ed8ec65e06c3b1e860dc3da4343592ce3))
* **navigation:** name the campaign when Back returns to its statistics ([#187](https://github.com/Jaquelene/jaquelene/issues/187)) ([f5a8ac6](https://github.com/Jaquelene/jaquelene/commit/f5a8ac6ee50b2d0665c12e4dd058010226b57dd0))
* **navigation:** name the page Back returns to ([#183](https://github.com/Jaquelene/jaquelene/issues/183)) ([8c6b05e](https://github.com/Jaquelene/jaquelene/commit/8c6b05e3df0b09fe03dfe1c691166904758cb361))
* **settings:** leave settings with the settings shortcut ([#191](https://github.com/Jaquelene/jaquelene/issues/191)) ([b216d81](https://github.com/Jaquelene/jaquelene/commit/b216d81a0c7a6e61c812c9f6aa8d66ec1bf16ebc))
* **settings:** merge Compaction and Recall into a Context page ([#199](https://github.com/Jaquelene/jaquelene/issues/199)) ([34e92d7](https://github.com/Jaquelene/jaquelene/commit/34e92d70a683412daa55b4bf2554e9dbb7534fcb))
* **usage:** show image generation apart from replies in usage and campaign spending ([#197](https://github.com/Jaquelene/jaquelene/issues/197)) ([079065c](https://github.com/Jaquelene/jaquelene/commit/079065cee92bbe53e4d811b40a2b557c1fd5e43c))


### Bug Fixes

* **agent:** name a campaign's own copy in the agent's document steps ([#190](https://github.com/Jaquelene/jaquelene/issues/190)) ([faa6621](https://github.com/Jaquelene/jaquelene/commit/faa6621f789201649023c44c2d3e3dcd6aafc9b8))
* **agent:** name documents and campaigns neutrally in steps while they load ([#196](https://github.com/Jaquelene/jaquelene/issues/196)) ([6e5ef54](https://github.com/Jaquelene/jaquelene/commit/6e5ef54d116158fc2a9abbec41a0efd472734572))
* **agent:** open an agent chat by loading it directly ([#179](https://github.com/Jaquelene/jaquelene/issues/179)) ([e119a31](https://github.com/Jaquelene/jaquelene/commit/e119a31d64dd0638ad3e35fc7703d1b4fde02f3e))
* **agent:** open chats started from a document instead of a new chat ([#171](https://github.com/Jaquelene/jaquelene/issues/171)) ([dd9f993](https://github.com/Jaquelene/jaquelene/commit/dd9f993ed21b87500d3287f39b7ea542e44b515e))
* **agent:** show an agent chat's title as soon as it opens ([#181](https://github.com/Jaquelene/jaquelene/issues/181)) ([d7a8247](https://github.com/Jaquelene/jaquelene/commit/d7a8247242bbd9afc10bfde522012498e0ba734a))
* **backend:** fail loading a live value when its stream fails or ends ([#174](https://github.com/Jaquelene/jaquelene/issues/174)) ([f78acc8](https://github.com/Jaquelene/jaquelene/commit/f78acc84ef6359e848c07592885f238f1ab6ba21))
* **campaigns:** forget the return page of deleted campaigns ([#193](https://github.com/Jaquelene/jaquelene/issues/193)) ([03b40e2](https://github.com/Jaquelene/jaquelene/commit/03b40e29c3dcb3ae3040423e514abf6239f15aa1))
* **chats:** let Claude and Codex manage their own context ([#186](https://github.com/Jaquelene/jaquelene/issues/186)) ([d1ff5ed](https://github.com/Jaquelene/jaquelene/commit/d1ff5ed307a07afef7f8404cbd0009468f99f0cf))
* **images:** keep an image's options button visible while its context menu is open ([#182](https://github.com/Jaquelene/jaquelene/issues/182)) ([5a78fb9](https://github.com/Jaquelene/jaquelene/commit/5a78fb929e42fd3b6c9a98cd02f9cde849fbb26e))
* **images:** keep focus on the nearest image after deleting ([#188](https://github.com/Jaquelene/jaquelene/issues/188)) ([6c3c02b](https://github.com/Jaquelene/jaquelene/commit/6c3c02b2cc3b807be6ace8ff5e22119d4f19da76))
* **navigation:** keep footer section buttons fixed instead of turning them into Back ([#178](https://github.com/Jaquelene/jaquelene/issues/178)) ([76b0ae5](https://github.com/Jaquelene/jaquelene/commit/76b0ae591738a0473d469fe6ab5d886867fe27a3))
* **ui:** keep row actions visible while their menu is open and stop native drag ghosts ([#172](https://github.com/Jaquelene/jaquelene/issues/172)) ([ad625c3](https://github.com/Jaquelene/jaquelene/commit/ad625c3d81b60b98ec7dbb059aea517a20121e89))
* **usage:** count only finished requests in usage totals ([#202](https://github.com/Jaquelene/jaquelene/issues/202)) ([2949edb](https://github.com/Jaquelene/jaquelene/commit/2949edbb2c4af4b116620980e3ecb229da3f382a))

## [0.6.0](https://github.com/Jaquelene/jaquelene/compare/v0.5.0...v0.6.0) (2026-12-03)


### Features

* **agent:** choose how much the agent may change on its own ([#127](https://github.com/Jaquelene/jaquelene/issues/127)) ([d1256c4](https://github.com/Jaquelene/jaquelene/commit/d1256c4e8bcf1510ab67c00b47405b5540adc7f9))
* **agent:** let the agent generate images in chats ([#162](https://github.com/Jaquelene/jaquelene/issues/162)) ([dc0e957](https://github.com/Jaquelene/jaquelene/commit/dc0e957f7bd6ae0910f68284c61aa61f8a06ccf5))
* **agent:** move the agent into the side panel and open documents in a full viewer ([#138](https://github.com/Jaquelene/jaquelene/issues/138)) ([3bf6954](https://github.com/Jaquelene/jaquelene/commit/3bf695403a9c989bcbfd28eef035741a6c1894a5))
* **agent:** read and edit a campaign's own documents with the document tools ([#151](https://github.com/Jaquelene/jaquelene/issues/151)) ([c2e302a](https://github.com/Jaquelene/jaquelene/commit/c2e302a2aae52c969b684a4452df414b32adad5b))
* **agent:** resizable agent pane beside details, sharing whatever is open ([#142](https://github.com/Jaquelene/jaquelene/issues/142)) ([1d8a7de](https://github.com/Jaquelene/jaquelene/commit/1d8a7deac0679939a617ad48734809358d7d0b63))
* **agent:** show tool steps live, then as a summary with outcomes and timing ([#124](https://github.com/Jaquelene/jaquelene/issues/124)) ([20b0cec](https://github.com/Jaquelene/jaquelene/commit/20b0cecd7b674a8ff2371d70724bac5f39edde35))
* **assets:** pick images from a searchable library dialog ([#135](https://github.com/Jaquelene/jaquelene/issues/135)) ([bf73607](https://github.com/Jaquelene/jaquelene/commit/bf7360777be08f1a89d1af40594473649385349f))
* **assets:** store images as content-addressed files served over asset:// ([#122](https://github.com/Jaquelene/jaquelene/issues/122)) ([516e63c](https://github.com/Jaquelene/jaquelene/commit/516e63c12e6032b5e1fb869e2df4683a608d9e87))
* **campaigns:** give campaigns a cover picked from the image library ([#136](https://github.com/Jaquelene/jaquelene/issues/136)) ([10daf1e](https://github.com/Jaquelene/jaquelene/commit/10daf1eb3f7c936bf28f945e0b3b72c8c2eeeb90))
* **campaigns:** mention library documents in a campaign to add them ([#143](https://github.com/Jaquelene/jaquelene/issues/143)) ([c3e7d72](https://github.com/Jaquelene/jaquelene/commit/c3e7d72565d2bc741ea319446ca038a8d53c3caa))
* **campaigns:** tell each campaign's story through a swappable narrator ([#165](https://github.com/Jaquelene/jaquelene/issues/165)) ([4a14808](https://github.com/Jaquelene/jaquelene/commit/4a14808dd9a35ff9cbd86300951bf0ac278d16ff))
* **chats:** copy messages and show when messages and steps happened ([#150](https://github.com/Jaquelene/jaquelene/issues/150)) ([2362917](https://github.com/Jaquelene/jaquelene/commit/2362917db8b14ca3c0dc1ff5da472d05b8c34045))
* **chats:** reveal generated images, open them full size, save and copy them ([#169](https://github.com/Jaquelene/jaquelene/issues/169)) ([a6c350f](https://github.com/Jaquelene/jaquelene/commit/a6c350f3ec3eed33db9176621748fc613be6b1a4))
* **chats:** show thinking as steps in the timeline, like tool use ([#132](https://github.com/Jaquelene/jaquelene/issues/132)) ([8d2d8d4](https://github.com/Jaquelene/jaquelene/commit/8d2d8d42a82ddda404a9f4427706021b83ee8a9d))
* **chats:** show when each step started on its line ([#154](https://github.com/Jaquelene/jaquelene/issues/154)) ([e4c8739](https://github.com/Jaquelene/jaquelene/commit/e4c8739a3f38afc527f5ddb60a784ed3c56e4929))
* **chats:** time replies, breaks, steps and chat list the way Starlight does ([#170](https://github.com/Jaquelene/jaquelene/issues/170)) ([ff8ae45](https://github.com/Jaquelene/jaquelene/commit/ff8ae45b3a39c37abc09eaf1379cfa9673291e40))
* **claude:** add a Claude Code client package ([#137](https://github.com/Jaquelene/jaquelene/issues/137)) ([9df2f91](https://github.com/Jaquelene/jaquelene/commit/9df2f9168b4d002143ce1033298e157152dc7f3b))
* **compaction:** keep a compaction history per campaign, out of the story ([#157](https://github.com/Jaquelene/jaquelene/issues/157)) ([3ba0e02](https://github.com/Jaquelene/jaquelene/commit/3ba0e02d5c4bb72900fb92c9becada5b6db0cf5d))
* **compaction:** offer to compact long campaigns after a break ([#147](https://github.com/Jaquelene/jaquelene/issues/147)) ([26ed3fc](https://github.com/Jaquelene/jaquelene/commit/26ed3fcbf1795e15b77266924866e436bd1d9467))
* **compaction:** summarize earlier messages when a chat outgrows its model ([#146](https://github.com/Jaquelene/jaquelene/issues/146)) ([120465c](https://github.com/Jaquelene/jaquelene/commit/120465c623dddd58838cdf1667ecca2b286535c6))
* **documents:** drop closing heading marks when joining a line onto the title ([#168](https://github.com/Jaquelene/jaquelene/issues/168)) ([6f1304f](https://github.com/Jaquelene/jaquelene/commit/6f1304f5381443baac9df1fe9d16248668005f0d))
* **documents:** drop leading block markup when joining a line onto the title ([#155](https://github.com/Jaquelene/jaquelene/issues/155)) ([05992ed](https://github.com/Jaquelene/jaquelene/commit/05992edd6081cad90362e339d24420622e4f3421))
* **documents:** embed library images with paste, drop and an image menu ([#140](https://github.com/Jaquelene/jaquelene/issues/140)) ([42ea0d1](https://github.com/Jaquelene/jaquelene/commit/42ea0d1f887a3a5d6ba4969960fc9597c02a235a))
* **documents:** flow multi-line pastes in the title into the text ([#158](https://github.com/Jaquelene/jaquelene/issues/158)) ([86467f6](https://github.com/Jaquelene/jaquelene/commit/86467f6045c459d859de42ed214386652a497168))
* **documents:** keep the caret's column when moving down from the title ([#160](https://github.com/Jaquelene/jaquelene/issues/160)) ([4a37a80](https://github.com/Jaquelene/jaquelene/commit/4a37a8006e807b6f1e744fce61a6288faf461c35))
* **documents:** keep the caret's column when moving up into the title ([#161](https://github.com/Jaquelene/jaquelene/issues/161)) ([f0e3ee8](https://github.com/Jaquelene/jaquelene/commit/f0e3ee87ec150df0955e981444221646d6b5a68e))
* **documents:** show and search folders in document pickers ([#133](https://github.com/Jaquelene/jaquelene/issues/133)) ([2ba9b97](https://github.com/Jaquelene/jaquelene/commit/2ba9b97828eced92b28701c096570a2013948c4d))
* **documents:** split and join the title with the text, and share one placeholder colour ([#148](https://github.com/Jaquelene/jaquelene/issues/148)) ([b9b2ca3](https://github.com/Jaquelene/jaquelene/commit/b9b2ca3b3e57b635a4d7d399946c03903d7775ed))
* **documents:** undo and redo the title and text as one history ([#153](https://github.com/Jaquelene/jaquelene/issues/153)) ([20fe37a](https://github.com/Jaquelene/jaquelene/commit/20fe37afe412a25ddf471d92dc167025783ed739))
* **image-generation:** add the image generation engine with a Codex adapter ([#152](https://github.com/Jaquelene/jaquelene/issues/152)) ([6106c27](https://github.com/Jaquelene/jaquelene/commit/6106c279ff2722dffb3bf347458d0080f9558abf))
* **image-generation:** generate images with OpenRouter models ([#159](https://github.com/Jaquelene/jaquelene/issues/159)) ([9c8b27a](https://github.com/Jaquelene/jaquelene/commit/9c8b27a4e710bc2ba4717effec52793d3250603a))
* **images:** add an Images section to browse, rename and delete images ([#163](https://github.com/Jaquelene/jaquelene/issues/163)) ([215c9e7](https://github.com/Jaquelene/jaquelene/commit/215c9e71e04c70d2baa26622a74ba900ed0290e6))
* **imaging:** normalize images and serve resized renditions through sharp ([#128](https://github.com/Jaquelene/jaquelene/issues/128)) ([8c0183b](https://github.com/Jaquelene/jaquelene/commit/8c0183b30039950a556cb88877ce017d380c5741))
* **library:** file documents into folders ([#126](https://github.com/Jaquelene/jaquelene/issues/126)) ([58ec1aa](https://github.com/Jaquelene/jaquelene/commit/58ec1aac474fe359b0a240627f5fa895541cd6b2))
* **providers:** add Claude Code as a provider ([#139](https://github.com/Jaquelene/jaquelene/issues/139)) ([1a7b5c5](https://github.com/Jaquelene/jaquelene/commit/1a7b5c5cbfab4016451353140d29cbdb2a160e82))
* **recall:** bring back compacted passages related to the latest message ([#166](https://github.com/Jaquelene/jaquelene/issues/166)) ([1c78645](https://github.com/Jaquelene/jaquelene/commit/1c78645b6d2b2d9640c6a5b8e7c17a4d1eba59b0))
* **side-panel:** replace stacked cards with a drill-in panel ([#134](https://github.com/Jaquelene/jaquelene/issues/134)) ([74c82ea](https://github.com/Jaquelene/jaquelene/commit/74c82ea631902fb9ba994f9f441a9fa6b68931d6))
* **statistics:** add an overall statistics page with campaign, agent and tool totals ([#156](https://github.com/Jaquelene/jaquelene/issues/156)) ([9c9f0a1](https://github.com/Jaquelene/jaquelene/commit/9c9f0a1fd5cc00cc9cd1aa9950faa857462a1928))
* **usage:** record image generation usage and cost ([#164](https://github.com/Jaquelene/jaquelene/issues/164)) ([9a39f8b](https://github.com/Jaquelene/jaquelene/commit/9a39f8bf8d7cd4d08dc677a0af9058a758346dcc))
* **usage:** show spending per campaign and filter usage by campaigns or the agent ([#167](https://github.com/Jaquelene/jaquelene/issues/167)) ([52406d2](https://github.com/Jaquelene/jaquelene/commit/52406d20961e54bac845c60a94dfabfa3f35557c))


### Bug Fixes

* **agent:** dock the agent pane, drop thread history and match chip corners to the shell ([#149](https://github.com/Jaquelene/jaquelene/issues/149)) ([2a4b2f7](https://github.com/Jaquelene/jaquelene/commit/2a4b2f7a065600a8dd74edeb5ffa8c9a1f060b6e))
* **chats:** default cursor on reply chrome, pointer on links ([#131](https://github.com/Jaquelene/jaquelene/issues/131)) ([4055e30](https://github.com/Jaquelene/jaquelene/commit/4055e3001d1f6a91e164cf93c03ae2807497ca52))
* **disk:** count reply usage records with the chats they belong to ([#130](https://github.com/Jaquelene/jaquelene/issues/130)) ([7d1e074](https://github.com/Jaquelene/jaquelene/commit/7d1e074b8e45787b3134c6247e4ee0aae1750b31))
* **documents:** dim placeholders and move between title and text with the keyboard ([#145](https://github.com/Jaquelene/jaquelene/issues/145)) ([887bcc9](https://github.com/Jaquelene/jaquelene/commit/887bcc98fb1f52318ee3f5ae192f6f8c294dac03))
* **shell:** render section sidebars inside their routes ([#141](https://github.com/Jaquelene/jaquelene/issues/141)) ([5dbef0c](https://github.com/Jaquelene/jaquelene/commit/5dbef0c4afff45f4ebdf2d7ad8af32e0aaa7b601))

## [0.5.0](https://github.com/Jaquelene/jaquelene/compare/v0.4.0...v0.5.0) (2026-12-03)


### Features

* **agent:** add an agent panel that sees what you're looking at ([#89](https://github.com/Jaquelene/jaquelene/issues/89)) ([f3ee637](https://github.com/Jaquelene/jaquelene/commit/f3ee6376c79678c35afd36d1d3907484f4f7fb80))
* **agent:** give Codex the agent's tools over MCP ([#109](https://github.com/Jaquelene/jaquelene/issues/109)) ([8856d85](https://github.com/Jaquelene/jaquelene/commit/8856d85883d5f1243d5c0afe9f48d476d9988aab))
* **agent:** keep a draft for each agent chat and for a new one ([#117](https://github.com/Jaquelene/jaquelene/issues/117)) ([cd47752](https://github.com/Jaquelene/jaquelene/commit/cd477527dc7f9fbca26d3b616367dca81b9f24cd))
* **agent:** let the agent propose document edits and new documents ([#113](https://github.com/Jaquelene/jaquelene/issues/113)) ([7f0d5a6](https://github.com/Jaquelene/jaquelene/commit/7f0d5a60816df680105c82ef9954da1430b8a8f1))
* **agent:** let the agent search and read documents and campaigns ([#103](https://github.com/Jaquelene/jaquelene/issues/103)) ([aa09b61](https://github.com/Jaquelene/jaquelene/commit/aa09b61c793d1bd8e1d5bcda8bf384aadb9ec380))
* **agent:** reopen agent on the last chat viewed ([#102](https://github.com/Jaquelene/jaquelene/issues/102)) ([82a9032](https://github.com/Jaquelene/jaquelene/commit/82a903243eb5f0ad331209f7979fc94c7cbdec89))
* **campaigns:** choose the character you play ([#100](https://github.com/Jaquelene/jaquelene/issues/100)) ([8773f58](https://github.com/Jaquelene/jaquelene/commit/8773f58760698a37baaa1cfd43e99aa5f5c65e07))
* **campaigns:** list and edit a campaign's documents from its panel ([#123](https://github.com/Jaquelene/jaquelene/issues/123)) ([efa913f](https://github.com/Jaquelene/jaquelene/commit/efa913f62833aa84aec9f9a9b3ce000373da6621))
* **disk:** measure updater cache and name the file manager on Windows and Linux ([#90](https://github.com/Jaquelene/jaquelene/issues/90)) ([3f06537](https://github.com/Jaquelene/jaquelene/commit/3f065370c9e9d8326fb3bf58e0d5fdfa736a78c9))
* **disk:** show agent chats apart from campaigns ([#99](https://github.com/Jaquelene/jaquelene/issues/99)) ([a78b728](https://github.com/Jaquelene/jaquelene/commit/a78b72838c3f4ffadf448b3e12c6eccca3b5fe8c))
* **documents:** resolve and edit documents through the source that owns them ([#120](https://github.com/Jaquelene/jaquelene/issues/120)) ([b81ff57](https://github.com/Jaquelene/jaquelene/commit/b81ff57b47edfda752b244fa99b5f4b83345d89f))
* **documents:** use file icons for documents ([#94](https://github.com/Jaquelene/jaquelene/issues/94)) ([24d4f0a](https://github.com/Jaquelene/jaquelene/commit/24d4f0a0f2f5453c8c35524ab7a6dd07757ef766))
* **home:** keep played times current while home stays open ([#118](https://github.com/Jaquelene/jaquelene/issues/118)) ([636251a](https://github.com/Jaquelene/jaquelene/commit/636251a95e66598b5858775081d86fe23318a98f))
* **home:** open on a home screen to continue or start a campaign ([#114](https://github.com/Jaquelene/jaquelene/issues/114)) ([95df61a](https://github.com/Jaquelene/jaquelene/commit/95df61a2988f60fbfed46ba7e74bbfbd0259fbc5))
* **library:** reopen library on the last document viewed ([#101](https://github.com/Jaquelene/jaquelene/issues/101)) ([5d30a3e](https://github.com/Jaquelene/jaquelene/commit/5d30a3ea93a0ce86183ff790090a644e384d4f7b))
* **models:** show which models use tools, make images or run their own agent ([#83](https://github.com/Jaquelene/jaquelene/issues/83)) ([6223660](https://github.com/Jaquelene/jaquelene/commit/6223660fd8b06b19b06f56d8bb9d9f96308cc01c))
* **navigation:** leave library and settings with escape ([#93](https://github.com/Jaquelene/jaquelene/issues/93)) ([e838522](https://github.com/Jaquelene/jaquelene/commit/e8385226ab2914e19ab0d46d5a9efc6dd45c3670))
* **navigation:** return to the last page from library and settings ([#81](https://github.com/Jaquelene/jaquelene/issues/81)) ([13f419c](https://github.com/Jaquelene/jaquelene/commit/13f419c67e368d35be7255c1f3de655e4b0877f2))
* **navigation:** show the escape shortcut on the back button ([#95](https://github.com/Jaquelene/jaquelene/issues/95)) ([192d69f](https://github.com/Jaquelene/jaquelene/commit/192d69faabdae603b5695279bcc69dcb4c74a57a))
* **settings:** give campaigns and the agent their own chat settings ([#108](https://github.com/Jaquelene/jaquelene/issues/108)) ([0192053](https://github.com/Jaquelene/jaquelene/commit/01920536f984c2db614c3d9d729bb68f9453392e))
* **settings:** reopen settings on the last page viewed ([#92](https://github.com/Jaquelene/jaquelene/issues/92)) ([52b84e2](https://github.com/Jaquelene/jaquelene/commit/52b84e26a9e5069c293dcf987518de84eb67e394))
* **statistics:** add a full statistics page for each campaign ([#112](https://github.com/Jaquelene/jaquelene/issues/112)) ([f9b94e0](https://github.com/Jaquelene/jaquelene/commit/f9b94e0393b72266ce94ffd005aa5c1f0e7a7e92))
* **statistics:** delete a chat's events with the chat ([#116](https://github.com/Jaquelene/jaquelene/issues/116)) ([faf43f3](https://github.com/Jaquelene/jaquelene/commit/faf43f384a4564751dd0c8325c330afe734c9103))
* **statistics:** log chat activity and show campaign statistics ([#106](https://github.com/Jaquelene/jaquelene/issues/106)) ([57f7e2e](https://github.com/Jaquelene/jaquelene/commit/57f7e2e0c7593ae744788941a226dbd24087e3ee))
* **statistics:** show sessions and time played per campaign ([#110](https://github.com/Jaquelene/jaquelene/issues/110)) ([374f106](https://github.com/Jaquelene/jaquelene/commit/374f106607d46fe96f7ee12517a33ffaee63d66f))
* **usage:** count stopped and failed replies per model ([#119](https://github.com/Jaquelene/jaquelene/issues/119)) ([4cbd350](https://github.com/Jaquelene/jaquelene/commit/4cbd35073fe14c0251e84a2ecb2d0c812a32f83b))
* **usage:** show why replies failed for each model ([#121](https://github.com/Jaquelene/jaquelene/issues/121)) ([56e1248](https://github.com/Jaquelene/jaquelene/commit/56e12487f85af158297d375f583b8d9a25cfc429))


### Bug Fixes

* **codex:** skip the login shell PATH lookup on Windows ([#87](https://github.com/Jaquelene/jaquelene/issues/87)) ([79fd232](https://github.com/Jaquelene/jaquelene/commit/79fd2325bb5a462a53d01e2cce279bc1d9ea26e5))
* **ui:** show notifications at the bottom right again ([#104](https://github.com/Jaquelene/jaquelene/issues/104)) ([2947ef0](https://github.com/Jaquelene/jaquelene/commit/2947ef028751b965af4be2e0e1f9611d6dec16fc))


### Performance Improvements

* **disk:** measure database tables apart from files ([#84](https://github.com/Jaquelene/jaquelene/issues/84)) ([6924864](https://github.com/Jaquelene/jaquelene/commit/6924864969e7ae7fd5b4acfcb419c5b0ddea7157))
* **disk:** measure database tables only after changes ([#86](https://github.com/Jaquelene/jaquelene/issues/86)) ([aea0ba1](https://github.com/Jaquelene/jaquelene/commit/aea0ba18175039eee281e7ec4f44cc9c6746e00b))

## [0.4.0](https://github.com/Jaquelene/jaquelene/compare/v0.3.0...v0.4.0) (2026-12-03)


### Features

* **appearance:** accept ⌘+ for zoom in ([#61](https://github.com/Jaquelene/jaquelene/issues/61)) ([6062cf9](https://github.com/Jaquelene/jaquelene/commit/6062cf991f2db6c2a5658437ea2de63848b01796))
* **appearance:** add an interface size setting with zoom shortcuts ([#60](https://github.com/Jaquelene/jaquelene/issues/60)) ([af3dc0c](https://github.com/Jaquelene/jaquelene/commit/af3dc0c35d258ad256fd4e62e3df70f675b5e959))
* **campaigns:** replace chats with campaigns built from notes ([#48](https://github.com/Jaquelene/jaquelene/issues/48)) ([62ac164](https://github.com/Jaquelene/jaquelene/commit/62ac164ef8f91f0bfbff791747d103b4453f000b))
* **codex:** add an app-server client ([#68](https://github.com/Jaquelene/jaquelene/issues/68)) ([de9dfb1](https://github.com/Jaquelene/jaquelene/commit/de9dfb189640f058d72cede1af47ee858b1ff505))
* **codex:** keep one conversation per chat ([#76](https://github.com/Jaquelene/jaquelene/issues/76)) ([77d9853](https://github.com/Jaquelene/jaquelene/commit/77d9853a223033286e1e9a2d3eca9029cdc26dc7))
* **disk:** split database usage into campaigns, notes and usage history ([#66](https://github.com/Jaquelene/jaquelene/issues/66)) ([af2edc3](https://github.com/Jaquelene/jaquelene/commit/af2edc34fdf6189f3ae80a969547559ae987eddf))
* **keyboard:** use Ctrl for command shortcuts outside macOS ([#72](https://github.com/Jaquelene/jaquelene/issues/72)) ([fac870d](https://github.com/Jaquelene/jaquelene/commit/fac870d57bbe553b411a4fddb4bf373a00f9c757))
* **markdown:** follow every editor link with ⌘-click ([#74](https://github.com/Jaquelene/jaquelene/issues/74)) ([35b6aa4](https://github.com/Jaquelene/jaquelene/commit/35b6aa48bac1d153ca8a2b08be38be05ad7e3ed3))
* **markdown:** open http and email links, edit chips as text ([#69](https://github.com/Jaquelene/jaquelene/issues/69)) ([adb7a42](https://github.com/Jaquelene/jaquelene/commit/adb7a42be77f8869faa3957fcd16a4c1d68c9883))
* **providers:** add Codex ([#71](https://github.com/Jaquelene/jaquelene/issues/71)) ([b69f3f4](https://github.com/Jaquelene/jaquelene/commit/b69f3f431ae8daca0fb3652a5e8554bed85ab22f))
* **settings:** open settings with ⌘, ([#65](https://github.com/Jaquelene/jaquelene/issues/65)) ([49ee91b](https://github.com/Jaquelene/jaquelene/commit/49ee91b4935b1f4f3476248a53de9f90a06ba4e1))
* **shell:** add create palette next to search ([#63](https://github.com/Jaquelene/jaquelene/issues/63)) ([a0bc28a](https://github.com/Jaquelene/jaquelene/commit/a0bc28a1a4d22a789f054890fd1c3c17826afee7))


### Bug Fixes

* **chats:** keep finished replies until they're saved ([#57](https://github.com/Jaquelene/jaquelene/issues/57)) ([5f0d871](https://github.com/Jaquelene/jaquelene/commit/5f0d871f5d4c55141680bf1a17d7cb25d89a6cd9))
* **providers:** stop only unfinished Codex turns and reword the setup hint ([#75](https://github.com/Jaquelene/jaquelene/issues/75)) ([5127e49](https://github.com/Jaquelene/jaquelene/commit/5127e49ad49554f86c42d51ba8db22f0b715cc76))


### Performance Improvements

* **notes:** recompute statistics once typing settles ([#67](https://github.com/Jaquelene/jaquelene/issues/67)) ([04a143b](https://github.com/Jaquelene/jaquelene/commit/04a143b1daf8ed60c362472cb4be2ff64df367ec))
* **notes:** resolve link names through a lookup built once per list ([#70](https://github.com/Jaquelene/jaquelene/issues/70)) ([77cc30e](https://github.com/Jaquelene/jaquelene/commit/77cc30ec6e53e0cf85544d1f0e7ed6150bcd8a65))

## [0.3.0](https://github.com/Jaquelene/jaquelene/compare/v0.2.0...v0.3.0) (2026-11-30)


### Features

* **chats:** delete a message and everything after it ([#46](https://github.com/Jaquelene/jaquelene/issues/46)) ([2e69e32](https://github.com/Jaquelene/jaquelene/commit/2e69e324321835fed294ad6422a40440c3518cd9))
* **chats:** edit messages and replies ([#38](https://github.com/Jaquelene/jaquelene/issues/38)) ([7c7a5d9](https://github.com/Jaquelene/jaquelene/commit/7c7a5d9c626ba4a08e7409969c439b52718a68f4))
* **chats:** make chats easier to read ([#47](https://github.com/Jaquelene/jaquelene/issues/47)) ([ee7c14c](https://github.com/Jaquelene/jaquelene/commit/ee7c14ced07ddc326fe59c1feb7308e5a6204830))
* **chats:** make message bubbles stand out more ([#54](https://github.com/Jaquelene/jaquelene/issues/54)) ([0ca41c8](https://github.com/Jaquelene/jaquelene/commit/0ca41c80b3692a1d7610f7318ca47f7717dcc72b))
* **chats:** make stopping a reply clearer and easier ([#32](https://github.com/Jaquelene/jaquelene/issues/32)) ([3ffab6d](https://github.com/Jaquelene/jaquelene/commit/3ffab6dc78a9bde9f13adbdf952e66209a16ab6c))
* **chats:** regenerate replies and switch between versions ([#36](https://github.com/Jaquelene/jaquelene/issues/36)) ([c8cf39b](https://github.com/Jaquelene/jaquelene/commit/c8cf39b9640227f30c48d2f0a0e84ab058a5c41e))
* **chats:** select and delete chats ([#35](https://github.com/Jaquelene/jaquelene/issues/35)) ([a60c4ff](https://github.com/Jaquelene/jaquelene/commit/a60c4ffd8f19c22ef8b1861cbe87866f64ffd196))
* **chats:** show context and usage in a side panel ([#51](https://github.com/Jaquelene/jaquelene/issues/51)) ([e846cf7](https://github.com/Jaquelene/jaquelene/commit/e846cf76afe96d78f8037b666fcd200eb0a39925))
* **chats:** write with the Markdown editor and save drafts ([#44](https://github.com/Jaquelene/jaquelene/issues/44)) ([a52e3da](https://github.com/Jaquelene/jaquelene/commit/a52e3da4a71bde8adca723b7e8d4023da819ece2))
* **library:** link notes with @ and add / commands ([#39](https://github.com/Jaquelene/jaquelene/issues/39)) ([854c17f](https://github.com/Jaquelene/jaquelene/commit/854c17fe48d0f0ee68c6f48e0d26e9ab5e774749))
* **library:** write Markdown notes and search with ⌘K ([#33](https://github.com/Jaquelene/jaquelene/issues/33)) ([2efbc66](https://github.com/Jaquelene/jaquelene/commit/2efbc6655bdafa55e4e3132014915c986100ce18))
* **markdown:** open links from the editor with ⌘-click and ⌘Enter ([#53](https://github.com/Jaquelene/jaquelene/issues/53)) ([e1b670d](https://github.com/Jaquelene/jaquelene/commit/e1b670dcb7999f3435033eb31d6b34184c25761b))


### Bug Fixes

* **items:** keep focus in the list after deleting ([#41](https://github.com/Jaquelene/jaquelene/issues/41)) ([49e6497](https://github.com/Jaquelene/jaquelene/commit/49e649729c5a4289efd37ec13e409ac82bf39e54))
* **markdown:** style only links that open and keep other destinations visible ([#50](https://github.com/Jaquelene/jaquelene/issues/50)) ([ca629b5](https://github.com/Jaquelene/jaquelene/commit/ca629b54116fc606f76c121730438b02bc290fb5))
* **markdown:** support brackets in link text ([#56](https://github.com/Jaquelene/jaquelene/issues/56)) ([1dcd863](https://github.com/Jaquelene/jaquelene/commit/1dcd863615f70eab1e24c45963047c127569c187))
* **settings:** show the Disk skeleton while scanning ([#37](https://github.com/Jaquelene/jaquelene/issues/37)) ([77df5be](https://github.com/Jaquelene/jaquelene/commit/77df5bea66399067ed588249ac04031b57dd87b9))
* **storage:** keep the app responsive while the database is busy ([#43](https://github.com/Jaquelene/jaquelene/issues/43)) ([474f53c](https://github.com/Jaquelene/jaquelene/commit/474f53c009c808234eb16d999347fc5893d29be5))
* **themes:** bring chart colors closer to Rosé Pine ([#49](https://github.com/Jaquelene/jaquelene/issues/49)) ([7398b9c](https://github.com/Jaquelene/jaquelene/commit/7398b9cd4788a8f09ffc7dcdd8efb6a9a4f6d7f9))
* **themes:** shift Midnight from slate blue to Rosé Pine violet ([#45](https://github.com/Jaquelene/jaquelene/issues/45)) ([b2e1aa4](https://github.com/Jaquelene/jaquelene/commit/b2e1aa4b187ca8f6d093c742149392a1b1b55df0))
* **themes:** warm up Daylight with Rosé Pine Dawn tones ([#52](https://github.com/Jaquelene/jaquelene/issues/52)) ([9c62a0c](https://github.com/Jaquelene/jaquelene/commit/9c62a0cc950840f385cf1438de24a1ec9364f620))
* **ui:** keep notifications out of the way ([#42](https://github.com/Jaquelene/jaquelene/issues/42)) ([c636887](https://github.com/Jaquelene/jaquelene/commit/c6368877fc3a0ff384c3cb2d9e4e4a0e5c349b1c))
* **ui:** stop a Space tap from skipping the hold ([#40](https://github.com/Jaquelene/jaquelene/issues/40)) ([317e44a](https://github.com/Jaquelene/jaquelene/commit/317e44ad6f666cdde156269087196713599f9ad0))

## [0.2.0](https://github.com/Jaquelene/jaquelene/compare/v0.1.0...v0.2.0) (2026-11-29)


### Features

* **chats:** add a setting to show or hide thinking ([#16](https://github.com/Jaquelene/jaquelene/issues/16)) ([5d9e274](https://github.com/Jaquelene/jaquelene/commit/5d9e274b09e4b5d1b61a75db1f52a5aa1433dd22))
* **chats:** chat with a model of your choice ([#13](https://github.com/Jaquelene/jaquelene/issues/13)) ([015853d](https://github.com/Jaquelene/jaquelene/commit/015853d87ba6ae38241e1db979ee146328620cf5))
* **chats:** format messages with Markdown ([#18](https://github.com/Jaquelene/jaquelene/issues/18)) ([fd64d0f](https://github.com/Jaquelene/jaquelene/commit/fd64d0fa3c52056dda6cdab73cfc160e0bae276b))
* **desktop:** keep loading steady ([#30](https://github.com/Jaquelene/jaquelene/issues/30)) ([aaa3073](https://github.com/Jaquelene/jaquelene/commit/aaa3073f5973d8e3b7c59dfef4841da748b34ae3))
* **desktop:** reopen on the last page ([#29](https://github.com/Jaquelene/jaquelene/issues/29)) ([3373ec2](https://github.com/Jaquelene/jaquelene/commit/3373ec2848f4b0d8e2a8c982a81295eda9f71749))
* **desktop:** reopen the window where it was ([#26](https://github.com/Jaquelene/jaquelene/issues/26)) ([1e0574c](https://github.com/Jaquelene/jaquelene/commit/1e0574ccb2337defd991d94146ea67ca26623d36))
* **settings:** add chat font and text size with a live preview ([#27](https://github.com/Jaquelene/jaquelene/issues/27)) ([90fe07f](https://github.com/Jaquelene/jaquelene/commit/90fe07f823bd9fec266cb22c1756921ff31974e4))
* **settings:** show caches separately in disk usage ([#23](https://github.com/Jaquelene/jaquelene/issues/23)) ([9e4e56b](https://github.com/Jaquelene/jaquelene/commit/9e4e56b8ee48871d3a417e68b90fd371f1043ced))
* **settings:** show every trace Jaquelene leaves on disk ([#17](https://github.com/Jaquelene/jaquelene/issues/17)) ([c969c38](https://github.com/Jaquelene/jaquelene/commit/c969c387d78ee21a4c6de362a5174e5f4b8a307e))
* **themes:** add Jaquelene Daylight and Midnight with a theme picker ([#14](https://github.com/Jaquelene/jaquelene/issues/14)) ([48e4fd6](https://github.com/Jaquelene/jaquelene/commit/48e4fd60f1849862c9c44892c52dff2d52087f94))
* **themes:** refine the Jaquelene palette ([#20](https://github.com/Jaquelene/jaquelene/issues/20)) ([ef5aa3f](https://github.com/Jaquelene/jaquelene/commit/ef5aa3ffa840ad9a84d880626c29e062fdf3ef78))
* **ui:** make corners softer and consistent ([#19](https://github.com/Jaquelene/jaquelene/issues/19)) ([acda61b](https://github.com/Jaquelene/jaquelene/commit/acda61bbc75adf839595fb6b63f5c1c62155dc77))
* **ui:** make text selectable only where it's useful ([#22](https://github.com/Jaquelene/jaquelene/issues/22)) ([a4989c3](https://github.com/Jaquelene/jaquelene/commit/a4989c338e5ba3f4789fe09402b23794c9e88097))
* **usage:** add a usage page ([#28](https://github.com/Jaquelene/jaquelene/issues/28)) ([874e4d0](https://github.com/Jaquelene/jaquelene/commit/874e4d0dd8950eaa4b97bc02116e609fe59e2c2c))
* **usage:** save tokens and cost for every request ([#24](https://github.com/Jaquelene/jaquelene/issues/24)) ([68e5676](https://github.com/Jaquelene/jaquelene/commit/68e56768dd01cf5406ff8c236eca421d6f61e42e))


### Bug Fixes

* **desktop:** open the window without flashes ([#25](https://github.com/Jaquelene/jaquelene/issues/25)) ([5e51d5e](https://github.com/Jaquelene/jaquelene/commit/5e51d5e3dfd4627aea9851d71ae0c4d838d345da))
* **themes:** restore the calmer Jaquelene palette ([#21](https://github.com/Jaquelene/jaquelene/issues/21)) ([0e8fac2](https://github.com/Jaquelene/jaquelene/commit/0e8fac2887ee74edaf4d7330b156300c7c5b5bf2))

## 0.1.0 (2026-11-29)


### Features

* **desktop:** add app shell with a resizable sidebar ([ddd8fbf](https://github.com/Jaquelene/jaquelene/commit/ddd8fbf643ea48352c5a0ff055ce004c6fe769fb))
* **desktop:** add app shell with a resizable sidebar ([5c3063f](https://github.com/Jaquelene/jaquelene/commit/5c3063fac79734433fd7f02f7f33174cd025ba2a))
* **desktop:** add history buttons and tooltips ([f3f28e2](https://github.com/Jaquelene/jaquelene/commit/f3f28e2afff68c3d15c937ab1eeb4a01b8c168b9))
* **desktop:** add settings, history buttons and tooltips ([377a6b4](https://github.com/Jaquelene/jaquelene/commit/377a6b42431c50e8ea5a803fe375a5fb6a5b5ba6))
* **providers:** connect OpenRouter with your own API key ([#7](https://github.com/Jaquelene/jaquelene/issues/7)) ([0a72304](https://github.com/Jaquelene/jaquelene/commit/0a7230484654521f7c279a302509568ce30ae724))
* **providers:** group OpenRouter settings and redesign the key window ([#12](https://github.com/Jaquelene/jaquelene/issues/12)) ([009af59](https://github.com/Jaquelene/jaquelene/commit/009af5910de9d8682a5e82554fd9eaf4e059494c))
* **settings:** add settings with a pointer cursor option ([d928fee](https://github.com/Jaquelene/jaquelene/commit/d928fee795f3d43c81b9f227a21ce8b05acb4ae6))
* **updates:** download and install updates from inside the app ([#8](https://github.com/Jaquelene/jaquelene/issues/8)) ([cbafa8b](https://github.com/Jaquelene/jaquelene/commit/cbafa8b6248033800a30acaa581f0a87851e8ae2))


### Bug Fixes

* **desktop:** keep scroll positions separate for each page ([06c3bef](https://github.com/Jaquelene/jaquelene/commit/06c3bef1c3c5e508346722159c23ee9146478aaf))
