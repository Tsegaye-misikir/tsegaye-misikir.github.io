// Generated static release. Publish only the listed files after integrity checks.
import {readFileSync,writeFileSync,mkdirSync,realpathSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=realpathSync(fileURLToPath(new URL('../../',import.meta.url)))
const files={
  "assistant/LICENSE.txt": "b5cb7ff7859e7d282d98fc43ab081b0dda5dc659dc3385cf65740c759a7e6a6c",
  "assistant/e5/input.bin": "2f35aee6cd8e8b82210a5f21459976162632e0ffd5652c0cd6c38ff6a4267f45",
  "assistant/e5/layer-00.bin": "213c3b375e56187e58f6db573fd37ae3b8b0d3d2f0bdb40622803739018e13d4",
  "assistant/e5/layer-01.bin": "3c6e8079fcac0a29fa3990a4dd0fed83b88f2d68980cdd226f3ac163acd2d5ce",
  "assistant/e5/layer-02.bin": "d428c998d5e1f86c88a95fa2c98b721066dd4c8b9f593b887dbdc96eb51f4f28",
  "assistant/e5/layer-03.bin": "b381fa22918a403de3ec09e2c568d6779072f92f5c4a7ca7ca7824e05ccd1f64",
  "assistant/e5/layer-04.bin": "b150d4139dd95c88e6b0083c1d8d7b25f7d0a773b5a65f0d107b1517bd534a8b",
  "assistant/e5/layer-05.bin": "b721a1068b6a9dfe3ea1bfca0dad3d800ec933f8e775d8535a0b9755a8f69e5a",
  "assistant/e5/layer-06.bin": "24c067f84ce2485da8f3a61e8883f47f5ab5acc3a66e2bb65f5a1e96acf5ba95",
  "assistant/e5/layer-07.bin": "d3c10dbb711cc47ac5dc0bdaa1cef603a5e7ca224b7ef1945de700f5d84cca21",
  "assistant/e5/layer-08.bin": "d378ebb975ea0fb30ea4e50e57be165e6ec1f3d860435d9762ca621425cd5984",
  "assistant/e5/layer-09.bin": "db8ab7a36733f670e06c8582cecb9a7171e2d97726a9b4e5bde5c7c9630c5e42",
  "assistant/e5/layer-10.bin": "75de0a5bbd0d3859214d68c5b67cf7efa066043aba7e9d51bf68fa7e14efbd85",
  "assistant/e5/layer-11.bin": "7476fd9377ab68725e82297579c03d8adefa500a8f993d367007f70cd903ba44",
  "assistant/local/LLAMA-LICENSE.txt": "94f29bbed6a22c35b992c5c6ebf0e7c92f13b836b90f36f461c9cf2f0f1d010d",
  "assistant/local/WLLAMA-LICENSE.txt": "5866e3bd7e3cbd3f7c8bea6efd8a1e7fa7cc8de68c30f428aff7c6584a0fb720",
  "assistant/local/wasm-00": "c8b5d0003eda594037079a42d295f5ada06986043a3eb23376516cee0795f02d",
  "assistant/local/wasm-01": "ae365a639fcea70f8200dcf8a668f85c815db53fdfc892ad17dedcb84c5f87bd",
  "assistant/local/wllama-4.1.0.js": "2ecbe275d43cfcfb853d431dc4a988bfb39252410b4d647f51db867aa7d117c7",
  "bert-encoder.js": "7278d4a96b9d295dc94b854678c726a93cd56f91a48c3ea63b5705e7e8af8d65",
  "boundaries-v1.json": "e7d7ef8c4bb54669bf8b96ddf213a406d66ff06305a72ac43357e9891b17640c",
  "clipboard.png": "5df5a3546a59dea05ff845f2729517514434b448dea3786d3e52d0f4c9783699",
  "dashboard.html": "d58f4c0a7553e21cd07896ae50a23333df1efc659d88a9e3f68f49552adbc1c1",
  "demo.min.js": "2ebc00f70f785df46082189bd771a9b0594981a6f94e5c14def7c7862093f40c",
  "directory-v1.json": "c2f502f89f7dfe2db757c1cf8bebc5090d5c993a18e2762f5e264d4a244a8ee6",
  "exchange.html": "bcd8aed68c1834af6e16741a534e95940e2c8fb2a90a2ae48c336c19a235cdcf",
  "fonts/dm-400.woff2": "cbec51610962b1c8c90928e9a2ff80be3c08046403c13f44a13dc7536146c21f",
  "fonts/dm-700.woff2": "c5146912331a53357f69ec728acd6be002e6c8567b4b543307e791d976ed9af5",
  "fonts/eth-400.woff2": "81b39e2fc0b21999619e180e54ff439ee38709a82046e4e9be30edb954de9a32",
  "fonts/eth-700.woff2": "63672407f8a2dfc758ccc36511af1af7aa5b8563a9ed3c234a244b2ffaa01ec4",
  "home.html": "b1b68eac7ef59f1433bd3292b0c6f8be924edfc88e1dd4f2cb1d0dab13eb6f99",
  "home/preview.json": "ee6eac4ac52288e4298c14486410f3936dac40017bc0ef13f4c97469a13b1172",
  "home/site.css": "f26a842922ed1f9ffa0960778c1fc4ea3977df8ce7135d603a5f3f0db6de3611",
  "home/site.js": "086d96f13e94db9bc56f175d213f3c3e04b822e261ed506adfa1b8e67abfdf7c",
  "home/team.webp": "b436acaebb4a91278155b8286325320ab8caa7fc01f52b3c0564739c0aa2d806",
  "index.html": "b1b68eac7ef59f1433bd3292b0c6f8be924edfc88e1dd4f2cb1d0dab13eb6f99",
  "notices.html": "7e1b36ee2ca699c28e05580d56994811c254b5104f53697d5c7c5e2559ce6fad",
  "pilot-brief.html": "b213b91f8a59119613b5b776d9361ba4f905a9a004401bd5d4e73c56afb63047",
  "pilot-guide.html": "9cae35c73fa98dd7aeac99392c0f19d508a7acb408ea31ee6ded05fb3220bb74",
  "research-brief.html": "30eb5b23725791c62bf113887482610a6e2b759c88fa0b2a98dacac2befb49db",
  "seasonal.html": "b956392c0917ff7709d7028ec03526933a803d685ddb4d1bca263bef3f61ba24",
  "styles.css": "07c9b983a5cf26e921a2d7591616094b54068291e500ef5abd73028bc68fb093",
  "sw.js": "d82e7aa3385d1b308b623c34d4e50b2068beacbb92222b85f20dd1d3aa8cadf6"
}
mkdirSync(resolve(root,'dist'))
for (const [name,hash] of Object.entries(files)) {
  const src=resolve(root,name), dest=resolve(root,'dist',name)
  if (realpathSync(src)!==src) throw Error(name)
  const data=readFileSync(src)
  if (createHash('sha256').update(data).digest('hex')!==hash) throw Error(name)
  mkdirSync(dirname(dest),{recursive:true})
  writeFileSync(dest,data,{flag:'wx'})
}
console.log('Verified '+Object.keys(files).length+' static assets')
