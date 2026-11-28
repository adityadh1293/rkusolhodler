      /* ——— Baked snapshot, fetched 25 Nov 2026, 23:36 WIB (UTC+7) ———
         TVL series + current TVL: DefiLlama API (api.llama.fi/protocol/raiku-staked-sol).
         Holders + supply: Phantom token page, 25 Nov 2026.
         Total SOL staked + APY: stake.raiku.com / Sanctum, 25 Nov 2026. */
      var SNAP = {
        asOf: "25 Nov 2026",
        stakedSOL: 181837.41,
        tvlUSD: 12294497,
        holders: 1076,
        supply: 177630,
        apy: 4.90,
        solUSD: 0,
        athUSD: 22103119,
        athDate: "26 Sep 2026",
        athISO: "2026-09-26",
        totalScore: 20683800.16,
        scoreAsOf: 1795676390000
      };
      /* Daily TVL in USD, 19 Sep – 25 Nov 2026 (DefiLlama). */
      var TVL = [
        ["2026-09-19",20569125],["2026-09-20",20119615],["2026-09-21",20113909],["2026-09-22",21311443],
        ["2026-09-23",21404503],["2026-09-24",20822376],["2026-09-25",21228548],["2026-09-26",22103119],
        ["2026-09-27",21891231],["2026-09-28",21968608],["2026-09-29",21470331],["2026-09-30",21687713],
        ["2026-10-01",21447837],["2026-10-02",21537690],["2026-10-03",21610088],["2026-10-04",21685222],
        ["2026-10-05",22021318],["2026-10-06",21923784],["2026-10-07",21843095],["2026-10-08",21098604],
        ["2026-10-09",19809512],["2026-10-10",19846045],["2026-10-11",19960401],["2026-10-12",20225304],
        ["2026-10-13",18994261],["2026-10-14",19365884],["2026-10-15",18923769],["2026-10-16",19061042],
        ["2026-10-17",18811115],["2026-10-18",18692203],["2026-10-19",18827624],["2026-10-20",18818817],
        ["2026-10-21",19190425],["2026-10-22",19132921],["2026-10-23",18647274],["2026-10-24",18402481],
        ["2026-10-25",18451117],["2026-10-26",18282316],["2026-10-27",18198697],["2026-10-28",18250667],
        ["2026-10-29",18431353],["2026-10-30",17093101],["2026-10-31",17359969],["2026-11-01",17217657],
        ["2026-11-02",16910548],["2026-11-03",16473095],["2026-11-04",16256926],["2026-11-05",16830809],
        ["2026-11-06",15811479],["2026-11-07",15925215],["2026-11-08",15793046],["2026-11-09",15397785],
        ["2026-11-10",15350261],["2026-11-11",14867378],["2026-11-12",14788742],["2026-11-13",14529574],
        ["2026-11-14",13984641],["2026-11-15",12296159],["2026-11-16",12779451],["2026-11-17",12813123],
        ["2026-11-18",13481201],["2026-11-19",13245536],["2026-11-20",13134863],["2026-11-21",12377029],
        ["2026-11-22",12769624],["2026-11-23",12831105],["2026-11-24",13099055],["2026-11-25",12294497]
      ];
      var MONTHS = {
        en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        id:["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],
        hi:["जन","फ़र","मार्च","अप्रैल","मई","जून","जुलाई","अग","सितं","अक्टू","नवं","दिसं"],
        zh:["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"],
        th:["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."],
        vi:["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],
        ru:["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"],
        sw:["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],
        ha:["Jan","Fab","Mar","Afr","Mayu","Yun","Yul","Agu","Sat","Okt","Nuw","Dis"],
        yo:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        am:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        zu:["Jan","Feb","Mashi","Apr","Meyi","Juni","Julayi","Agasti","Sep","Okth","Nove","Dis"],
        es:["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],
        ar:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
        fr:["Janv.","Févr.","Mars","Avr.","Mai","Juin","Juil.","Août","Sept.","Oct.","Nov.","Déc."],
        bn:["জানু","ফেব্রু","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টে","অক্টো","নভে","ডিসে"],
        pt:["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],
        ur:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],
        de:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],
        ja:["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"],
        tr:["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"],
        ko:["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"],
        it:["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"],
        fil:["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],
        ms:["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],
        jv:["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],
        su:["Jan","Feb","Mar","Apr","Méi","Jun","Jul","Agu","Sep","Okt","Nov","Dés"],
        pa:["ਜਨ","ਫ਼ਰ","ਮਾਰਚ","ਅਪ੍ਰੈ","ਮਈ","ਜੂਨ","ਜੁਲਾ","ਅਗ","ਸਤੰ","ਅਕਤੂ","ਨਵੰ","ਦਸੰ"],
        fa:["ژانویه","فوریه","مارس","آوریل","مه","ژوئن","ژوئیه","اوت","سپتامبر","اکتبر","نوامبر","دسامبر"],
        ps:["جنوري","فبروري","مارچ","اپریل","مې","جون","جولای","اګست","سپتمبر","اکتوبر","نومبر","دسمبر"],
        uk:["січ","лют","бер","кві","тра","чер","лип","сер","вер","жов","лис","гру"],
        pl:["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","paź","lis","gru"],
        nl:["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],
        ta:["ஜன","பிப்","மார்","ஏப்","மே","ஜூன்","ஜூலை","ஆக","செப்","அக்","நவ","டிச"],
        te:["జన","ఫిబ్ర","మార్చి","ఏప్రి","మే","జూన్","జూలై","ఆగ","సెప్టెం","అక్టో","నవం","డిసెం"],
        mr:["जाने","फेब्रु","मार्च","एप्रि","मे","जून","जुलै","ऑग","सप्टें","ऑक्टो","नोव्हें","डिसें"],
        gu:["જાન્યુ","ફેબ્રુ","માર્ચ","એપ્રિ","મે","જૂન","જુલાઈ","ઑગ","સપ્ટે","ઑક્ટો","નવે","ડિસે"],
        kn:["ಜನ","ಫೆಬ್ರು","ಮಾರ್ಚ್","ಏಪ್ರಿ","ಮೇ","ಜೂನ್","ಜುಲೈ","ಆಗ","ಸೆಪ್ಟೆಂ","ಅಕ್ಟೋ","ನವೆಂ","ಡಿಸೆಂ"],
        ml:["ജനു","ഫെബ്രു","മാർച്ച്","ഏപ്രി","മേയ്","ജൂൺ","ജൂലൈ","ഓഗ","സെപ്റ്റം","ഒക്ടോ","നവം","ഡിസം"],
        he:["ינו","פבר","מרץ","אפר","מאי","יונ","יול","אוג","ספט","אוק","נוב","דצמ"],
        el:["Ιαν","Φεβ","Μαρ","Απρ","Μαΐ","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"],
        sv:["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],
        nb:["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],
        da:["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],
        fi:["tammi","helmi","maalis","huhti","touko","kesä","heinä","elo","syys","loka","marras","joulu"],
        cs:["led","úno","bře","dub","kvě","čvn","čvc","srp","zář","říj","lis","pro"],
        ro:["ian","feb","mar","apr","mai","iun","iul","aug","sep","oct","nov","dec"],
        hu:["jan","feb","már","ápr","máj","jún","júl","aug","szept","okt","nov","dec"],
        bg:["яну","фев","мар","апр","май","юни","юли","авг","сеп","окт","ное","дек"],
        sr:["јан","феб","мар","апр","мај","јун","јул","авг","сеп","окт","нов","дец"],
        hr:["sij","velj","ožu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],
        my:["ဇန်","ဖေ","မတ်","ဧပြီ","မေ","ဇွန်","ဇူလိုင်","ဩဂုတ်","စက်","အောက်","နို","ဒီ"],
        km:["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"],
        ne:["जन","फेब्रु","मार्च","अप्रि","मे","जुन","जुलाई","अग","सेप्टे","अक्टो","नोभे","डिसे"],
        si:["ජන","පෙබ","මාර්තු","අප්‍රේ","මැයි","ජූනි","ජූලි","අගෝ","සැප්","ඔක්","නොවැ","දෙසැ"],
        kk:["қаң","ақп","нау","сәу","мам","мау","шіл","там","қыр","қаз","қар","жел"],
        uz:["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],
        az:["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],
        ka:["იან","თებ","მარ","აპრ","მაი","ივნ","ივლ","აგვ","სექ","ოქტ","ნოე","დეკ"],
        hy:["հնվ","փտր","մրտ","ապր","մյս","հնս","հլս","օգս","սպտ","հկտ","նմբ","դկտ"],
        ku:["Rêbendan","Reşemî","Adar","Nîsan","Gulan","Pûşper","Tîrmeh","Tebax","Îlon","Cotmeh","Mijdar","Berfanbar"],
        ig:["Jen","Feb","Maa","Epr","Mee","Jun","Jul","Ọgọ","Sep","Ọkt","Nov","Dis"],
        so:["Janaayo","Febraayo","Maarso","Abriil","Maajo","Juun","Luuliyo","Agoosto","Sebtembar","Oktoobar","Noofembar","Disembar"],
        mg:["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],
        ht:["Jan","Fev","Mas","Avr","Me","Jen","Jiy","Out","Sep","Okt","Nov","Des"],
        ca:["gen","feb","mar","abr","mai","jun","jul","ago","set","oct","nov","des"],
      };
      var LOCALES = { en:"en-US", id:"id-ID", hi:"hi-IN", zh:"zh-CN", th:"th-TH", vi:"vi-VN", ru:"ru-RU", sw:"sw-KE", ha:"ha-NG", yo:"yo-NG", am:"am-ET", zu:"zu-ZA", es:"es-ES", ar:"ar-EG", fr:"fr-FR", bn:"bn-BD", pt:"pt-BR", ur:"ur-PK", de:"de-DE", ja:"ja-JP", tr:"tr-TR", ko:"ko-KR", it:"it-IT", fil:"fil-PH", ms:"ms-MY", jv:"jv-ID", su:"su-ID", pa:"pa-IN", fa:"fa-IR", ps:"ps-AF", uk:"uk-UA", pl:"pl-PL", nl:"nl-NL", ta:"ta-IN", te:"te-IN", mr:"mr-IN", gu:"gu-IN", kn:"kn-IN", ml:"ml-IN", he:"he-IL", el:"el-GR", sv:"sv-SE", nb:"nb-NO", da:"da-DK", fi:"fi-FI", cs:"cs-CZ", ro:"ro-RO", hu:"hu-HU", bg:"bg-BG", sr:"sr-RS", hr:"hr-HR", my:"my-MM", km:"km-KH", ne:"ne-NP", si:"si-LK", kk:"kk-KZ", uz:"uz-UZ", az:"az-AZ", ka:"ka-GE", hy:"hy-AM", ku:"ku-TR", ig:"ig-NG", so:"so-SO", mg:"mg-MG", ht:"ht-HT", ca:"ca-ES" };
      var I18N = {
        en: {
          snapBadge:"Snapshot · 25 Nov 2026", footerSnap:"SNAPSHOT · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKING LEDGER", langLabel:"Language",
          kicker:"Raiku · Liquid staking on Solana",
          heroTitle:"Every SOL staked with Raiku, in plain sight.",
          heroSub:"$rkuSOL is Raiku's liquid staking token. This public page tracks how much SOL is staked behind it, what the pool is worth, how many wallets hold it, and how the total has moved since launch — all from public, verifiable sources.",
          statStaked:"Total SOL staked",
          heroFigSub:"Staked through Raiku's validator pool and represented by $rkuSOL — a token that keeps earning while it stays liquid across Solana DeFi.",
          statTvl:"Total value locked", statTvlSub:"US dollar value of the stake pool (DefiLlama).",
          statHolders:"Total holders", statHoldersSub:"Wallets holding $rkuSOL (Phantom).",
          statSupply:"$rkuSOL supply", statSupplySub:"Tokens in circulation (Phantom).",
          statApy:"Staking APY", statApySub:"Realised yield over the last 10 epochs (Sanctum) — snapshot, not live.",
          statRate:"Exchange rate", statRateSub:"SOL per 1 $rkuSOL, implied by stake ÷ supply.",
          statPrice:"$rkuSOL price", statPriceSub:"Exchange rate × live SOL price (Jupiter).",
          chartTitle:"Staking progress", chartTag:"TVL · USD · Daily",
          chartIntro:"The pool's total value locked, day by day, since DefiLlama began tracking Raiku Staked SOL on 19 September 2026.",
          range30:"Last 30 days", rangeAll:"All time", chg30Label:"30-day change", chg7Label:"7-day change",
          athNow:"Now", athOf:"of all-time high", athHigh:"All-time high",
          pointsTitle:"Holder points", pointsTag:"Farming · Status",
          pointsStatusTitle:"No official points programme — yet",
          pointsStatusBody:"As of this snapshot, Raiku runs no public points programme for $rkuSOL holders, and no points total is published anywhere official. What holders earn today is yield: the APY above, paid through a rising $rkuSOL exchange rate. If Raiku announces a points programme, it will appear on Raiku's official channels first — treat any unofficial points claim with caution.",
          trackerTitle:"Your own points log",
          trackerNote:"Farming points on platforms that reward $rkuSOL activity? Keep a running tally here. Entries live only while this page is open — nothing is saved or sent anywhere.",
          platformLabel:"Platform", pointsLabel:"Points", noteLabel:"Note (optional)", addBtn:"Add entry",
          optOther:"Other", emptyLog:"No entries yet.", totalPoints:"Total points logged", deleteLabel:"Delete",
          aboutTitle:"Where the yield comes from", aboutTag:"$rkuSOL · Earnings",
          aboutIntro:"A conventional liquid staking token earns from inflation rewards and, at best, MEV. $rkuSOL stacks a third source on top: the revenue of Raiku's blockspace coordination auctions.",
          earn1T:"Staking rewards",
          earn1B:"SOL staked with Raiku's validator earns Solana's network inflation rewards. The validator charges 0% commission and 0% MEV commission, so rewards pass through to stakers in full.",
          earn2T:"MEV",
          earn2B:"Maximal extractable value captured by the validator while producing blocks is shared with the pool, lifting the $rkuSOL exchange rate over time.",
          earn3T:"Auction revenue",
          earn3B:"Raiku sells guaranteed blockspace through Ahead-of-Time (AOT) and Just-in-Time (JIT) auctions to trading firms that need certain inclusion. That coordination revenue flows back to $rkuSOL holders — a first for a Solana LST.",
          howTitle:"Stake in three steps", howTag:"stake.raiku.com",
          step1:"Open stake.raiku.com and connect a Solana wallet such as Phantom or Solflare.",
          step2:"Enter the amount of SOL to stake and confirm. You receive $rkuSOL in return, at the day's exchange rate.",
          step3:"Hold $rkuSOL to earn, use it across Solana DeFi, or unstake back to SOL at any time from the same page.",
          stakeBtn:"Stake at stake.raiku.com", sourcesTitle:"Sources",
          srcLlama:"TVL today and the full daily TVL history, including the all-time high.",
          srcPhantom:"Holder count and circulating supply of the $rkuSOL mint.",
          srcSanctum:"Realised APY for $rkuSOL over the last 10 epochs.",
          srcRaiku:"Raiku's official staking page — total SOL staked and the live exchange rate.",
          srcCompass:"Validator profile: commission, uptime and performance.",
          srcBrandName:"Brand",
          srcBrand:"This page's colours and type follow Raiku's official brand kit: Paper, Ink and Geist.",
          footerLeft:"Community-made website — not official, not affiliated with Raiku.",
          chartAria:"Line chart of $rkuSOL total value locked in US dollars",
          statScore:"Total holder score", statScoreSub:"Every holder's balance-days combined (1 $rkuSOL = 1 point per day), from on-chain supply history. Grows live.", liveBadge:"Live",
          navDashboard:"Dashboard", navStats:"Stats", navWallet:"Checker", navLeaderboard:"Leaderboard", navChart:"Chart", navStakes:"Latest stakes", navValidator:"Validator blocks", navActivity:"Activity", navLoop:"Calculator & Guide", navYield:"Yield", navHow:"How to stake",
          lbTitle:"Holder leaderboard", lbTag:"Top holders",
          lbIntro:"Every $rkuSOL holder — rank by score (balance × days held) or by amount staked. Search any address to find its rank — click a row to check that wallet.",
          lbSearchPh:"Search an address…", lbRank:"Rank", lbHolder:"Holder", lbBal:"$rkuSOL", lbScore:"Score",
          lbNone:"No holder matches that search.", lbMeta:"{n} holders · scores grow live (1 $rkuSOL = 1 point per day)",
          lbMetaLive:"{n} holders · live on-chain · updated {t} · scores grow live (1 $rkuSOL = 1 point per day)", lbTierUnit:"holders",
          lbLiveNote:"Live on-chain · updated {t} · unstaked wallets excluded", lbSnapNote:"Loading live data…",
          lbByScore:"By score", lbByBal:"By amount staked",
          stakesTitle:"Latest $rkuSOL stakes", stakesTag:"Live · On-chain",
          stakesIntro:"The most recent $rkuSOL stake, unstake and transfer activity, read live from the mint account's transactions on Solana mainnet.",
          stakesColType:"Type", stakesColAmt:"Amount", stakesColWallet:"Wallet", stakesColTime:"Time", stakesColTx:"Tx",
          stakesLoading:"Scanning recent $rkuSOL transactions…", stakesEmpty:"No recent activity found.",
          valTitle:"Raiku validator blocks", valTag:"Live · On-chain",
          valIntro:"The Raiku validator's block production this epoch and its most recently produced blocks, read live from Solana RPC.",
          valEpoch:"Epoch", valLeader:"Leader slots so far", valBlocks:"Blocks produced", valSkip:"Skip rate",
          valAvgFee:"Avg fee reward (scanned)", valAvgTx:"Avg txs / block",
          valColSlot:"Slot", valColTime:"Time (UTC)", valColTx:"Txs", valColFee:"Fee reward", valColLink:"Explorer",
          valLoading:"Scanning Raiku's latest blocks…", valEmpty:"No completed Raiku slots yet this epoch.",
          loopTitle:"$rkuSOL loop calculator", loopTag:"Estimate · Your inputs",
          loopIntro:"Estimate a leveraged $rkuSOL loop (stake, borrow SOL against it, stake again) from your own assumptions. Every number below is computed from the inputs you set — it is a calculator, not a promise of returns.",
          loopCap:"Initial capital (SOL)", loopLst:"$rkuSOL staking APY (%)", loopBor:"SOL borrow APY (%)", loopLev:"Leverage (multiply)",
          loopNet:"Net looped APY", loopYearly:"Est. yearly profit", loopBuffer:"Depeg buffer", loopBufferSub:"at 80% liquidation LTV",
          loopCol:"Total collateral", loopDebt:"Borrowed debt", loopGross:"Gross yield / yr", loopCost:"Borrow cost / yr",
          loopSpreadPos:"Positive spread", loopSpreadNeg:"Negative spread",
          loopWarn:"Negative spread: the borrow APY is above the staking APY, so looping loses money at these inputs.",
          loopNote:"Defaults: staking APY is the Sanctum snapshot shown above; borrow APY loads live from Kamino's main SOL market and stays editable. Leverage multiplies losses as well as gains and can be liquidated if $rkuSOL depegs or rates move.",
          dashTitle:"Dashboard", dashTag:"Live overview",
          dashIntro:"Everything about $rkuSOL at a glance — the pool, its holders, the Raiku validator and the latest activity, live from public on-chain sources.",
          dashStakedSub:"SOL behind every $rkuSOL in circulation.",
          dashSol:"SOL price", dashSolSub:"Live SOL/USD (Jupiter).",
          dashTiers:"Holder tiers",
          dashValidator:"Raiku validator", dashLeader:"Leader slots (epoch)", dashValStake:"Validator stake",
          dashValSub:"Activated stake and leader slots of Raiku's validator this epoch, read live on-chain.",
          dashChart:"TVL · last 30 days", dashTop:"Top holders", dashStakes:"Latest stakes",
          dashViewLb:"Full leaderboard →", dashViewAct:"All activity →"
        },
        id: {
          snapBadge:"Cuplikan · 25 Nov 2026", footerSnap:"CUPLIKAN · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · CATATAN STAKING", langLabel:"Bahasa",
          kicker:"Raiku · Liquid staking di Solana",
          heroTitle:"Semua SOL yang di-stake di Raiku, terbuka untuk semua.",
          heroSub:"$rkuSOL adalah token liquid staking dari Raiku. Halaman publik ini memantau berapa SOL yang di-stake di belakangnya, berapa nilai pool-nya, berapa dompet yang memegangnya, dan bagaimana totalnya bergerak sejak peluncuran — semuanya dari sumber publik yang bisa diverifikasi.",
          statStaked:"Total SOL ter-stake",
          heroFigSub:"Di-stake lewat pool validator Raiku dan diwakili oleh $rkuSOL — token yang terus menghasilkan sambil tetap likuid di seluruh DeFi Solana.",
          statTvl:"Total nilai terkunci (TVL)", statTvlSub:"Nilai pool staking dalam dolar AS (DefiLlama).",
          statHolders:"Total holder", statHoldersSub:"Dompet yang memegang $rkuSOL (Phantom).",
          statSupply:"Suplai $rkuSOL", statSupplySub:"Token yang beredar (Phantom).",
          statApy:"APY staking", statApySub:"Imbal hasil terealisasi 10 epoch terakhir (Sanctum) — snapshot, bukan live.",
          statRate:"Kurs tukar", statRateSub:"SOL per 1 $rkuSOL, tersirat dari stake ÷ suplai.",
          statPrice:"Harga $rkuSOL", statPriceSub:"Kurs tukar × harga SOL live (Jupiter).",
          chartTitle:"Progres staking", chartTag:"TVL · USD · Harian",
          chartIntro:"Total nilai terkunci pool ini, hari demi hari, sejak DefiLlama mulai melacak Raiku Staked SOL pada 19 September 2026.",
          range30:"30 hari terakhir", rangeAll:"Semua waktu", chg30Label:"Perubahan 30 hari", chg7Label:"Perubahan 7 hari",
          athNow:"Sekarang", athOf:"dari rekor tertinggi", athHigh:"Rekor tertinggi",
          pointsTitle:"Poin holder", pointsTag:"Farming · Status",
          pointsStatusTitle:"Belum ada program poin resmi",
          pointsStatusBody:"Per cuplikan ini, Raiku belum menjalankan program poin publik untuk holder $rkuSOL, dan tidak ada total poin yang diterbitkan di kanal resmi mana pun. Yang diperoleh holder saat ini adalah imbal hasil: APY di atas, dibayarkan lewat kurs $rkuSOL yang terus naik. Jika Raiku mengumumkan program poin, pengumumannya akan muncul pertama kali di kanal resmi Raiku — waspadai klaim poin tidak resmi.",
          trackerTitle:"Catatan poinmu sendiri",
          trackerNote:"Farming poin di platform yang memberi reward untuk aktivitas $rkuSOL? Catat totalnya di sini. Entri hanya tersimpan selama halaman ini terbuka — tidak disimpan dan tidak dikirim ke mana pun.",
          platformLabel:"Platform", pointsLabel:"Poin", noteLabel:"Catatan (opsional)", addBtn:"Tambah entri",
          optOther:"Lainnya", emptyLog:"Belum ada entri.", totalPoints:"Total poin tercatat", deleteLabel:"Hapus",
          aboutTitle:"Dari mana imbal hasilnya", aboutTag:"$rkuSOL · Pendapatan",
          aboutIntro:"Token liquid staking biasa menghasilkan dari reward inflasi dan, paling banter, MEV. $rkuSOL menumpuk sumber ketiga di atasnya: pendapatan lelang koordinasi blockspace Raiku.",
          earn1T:"Reward staking",
          earn1B:"SOL yang di-stake di validator Raiku memperoleh reward inflasi jaringan Solana. Validator ini mengenakan komisi 0% dan komisi MEV 0%, jadi reward diteruskan utuh ke staker.",
          earn2T:"MEV",
          earn2B:"Maximal extractable value yang ditangkap validator saat memproduksi blok dibagikan ke pool, mengangkat kurs $rkuSOL dari waktu ke waktu.",
          earn3T:"Pendapatan lelang",
          earn3B:"Raiku menjual blockspace bergaransi lewat lelang Ahead-of-Time (AOT) dan Just-in-Time (JIT) ke firma trading yang butuh kepastian masuk blok. Pendapatan koordinasi itu mengalir kembali ke holder $rkuSOL — yang pertama untuk LST Solana.",
          howTitle:"Stake dalam tiga langkah", howTag:"stake.raiku.com",
          step1:"Buka stake.raiku.com dan hubungkan dompet Solana seperti Phantom atau Solflare.",
          step2:"Masukkan jumlah SOL yang mau di-stake lalu konfirmasi. Kamu menerima $rkuSOL sebagai gantinya, sesuai kurs hari itu.",
          step3:"Pegang $rkuSOL untuk menghasilkan, pakai di seluruh DeFi Solana, atau unstake kembali ke SOL kapan saja dari halaman yang sama.",
          stakeBtn:"Stake di stake.raiku.com", sourcesTitle:"Sumber",
          srcLlama:"TVL hari ini dan seluruh riwayat TVL harian, termasuk rekor tertingginya.",
          srcPhantom:"Jumlah holder dan suplai beredar dari mint $rkuSOL.",
          srcSanctum:"APY terealisasi $rkuSOL selama 10 epoch terakhir.",
          srcRaiku:"Halaman staking resmi Raiku — total SOL ter-stake dan kurs live.",
          srcCompass:"Profil validator: komisi, uptime, dan performa.",
          srcBrandName:"Brand",
          srcBrand:"Warna dan huruf halaman ini mengikuti brand kit resmi Raiku: Paper, Ink, dan Geist.",
          footerLeft:"Website buatan komunitas — bukan resmi, tidak berafiliasi dengan Raiku.",
          chartAria:"Grafik garis total nilai terkunci $rkuSOL dalam dolar AS",
          statScore:"Total skor holder", statScoreSub:"Gabungan saldo-harian semua holder (1 $rkuSOL = 1 poin per hari), dari riwayat suplai on-chain. Bertambah live.", liveBadge:"Live",
          navDashboard:"Dashboard", navStats:"Statistik", navWallet:"Checker", navLeaderboard:"Peringkat", navChart:"Grafik", navStakes:"Stake terbaru", navValidator:"Blok validator", navActivity:"Aktivitas", navLoop:"Kalkulator & Panduan", navYield:"Yield", navHow:"Cara stake",
          lbTitle:"Peringkat holder", lbTag:"Holder teratas",
          lbIntro:"Semua holder $rkuSOL — urutkan berdasarkan skor (saldo × hari dipegang) atau berdasarkan jumlah staking. Cari alamat apa pun untuk melihat peringkatnya — klik barisnya untuk mengecek dompet itu.",
          lbSearchPh:"Cari alamat…", lbRank:"Peringkat", lbHolder:"Holder", lbBal:"$rkuSOL", lbScore:"Skor",
          lbNone:"Tidak ada holder yang cocok dengan pencarian itu.", lbMeta:"{n} holder · skor bertambah live (1 $rkuSOL = 1 poin per hari)",
          lbMetaLive:"{n} holder · live on-chain · diperbarui {t} · skor bertambah live (1 $rkuSOL = 1 poin per hari)", lbTierUnit:"holder",
          lbLiveNote:"Live on-chain · diperbarui {t} · wallet yang sudah unstake tidak dihitung", lbSnapNote:"Memuat data live…",
          lbByScore:"Berdasarkan skor", lbByBal:"Berdasarkan jumlah staking",
          stakesTitle:"Stake $rkuSOL terbaru", stakesTag:"Live · On-chain",
          stakesIntro:"Aktivitas stake, unstake, dan transfer $rkuSOL paling baru, dibaca live dari transaksi akun mint di Solana mainnet.",
          stakesColType:"Tipe", stakesColAmt:"Jumlah", stakesColWallet:"Dompet", stakesColTime:"Waktu", stakesColTx:"Tx",
          stakesLoading:"Memindai transaksi $rkuSOL terbaru…", stakesEmpty:"Tidak ada aktivitas terbaru ditemukan.",
          valTitle:"Blok validator Raiku", valTag:"Live · On-chain",
          valIntro:"Produksi blok validator Raiku pada epoch ini dan blok-blok terakhir yang diproduksinya, dibaca live dari RPC Solana.",
          valEpoch:"Epoch", valLeader:"Slot leader sejauh ini", valBlocks:"Blok diproduksi", valSkip:"Tingkat skip",
          valAvgFee:"Rata-rata fee reward (dipindai)", valAvgTx:"Rata-rata tx / blok",
          valColSlot:"Slot", valColTime:"Waktu (UTC)", valColTx:"Tx", valColFee:"Fee reward", valColLink:"Explorer",
          valLoading:"Memindai blok terakhir Raiku…", valEmpty:"Belum ada slot Raiku yang selesai pada epoch ini.",
          loopTitle:"Kalkulator loop $rkuSOL", loopTag:"Perkiraan · Inputmu",
          loopIntro:"Perkirakan loop $rkuSOL berleverage (stake, pinjam SOL dengan jaminannya, stake lagi) dari asumsimu sendiri. Semua angka di bawah dihitung dari input yang kamu tetapkan — ini kalkulator, bukan janji imbal hasil.",
          loopCap:"Modal awal (SOL)", loopLst:"APY staking $rkuSOL (%)", loopBor:"APY pinjam SOL (%)", loopLev:"Leverage (multiply)",
          loopNet:"APY loop bersih", loopYearly:"Perkiraan profit tahunan", loopBuffer:"Buffer depeg", loopBufferSub:"pada LTV likuidasi 80%",
          loopCol:"Total kolateral", loopDebt:"Utang pinjaman", loopGross:"Yield kotor / thn", loopCost:"Biaya pinjam / thn",
          loopSpreadPos:"Spread positif", loopSpreadNeg:"Spread negatif",
          loopWarn:"Spread negatif: APY pinjam di atas APY staking, jadi looping merugi pada input ini.",
          loopNote:"Default: APY staking adalah snapshot Sanctum di atas; APY pinjam dimuat live dari pasar SOL utama Kamino dan tetap bisa diubah. Leverage melipatgandakan kerugian juga dan bisa terlikuidasi bila $rkuSOL depeg atau suku bunga bergerak.",
          dashTitle:"Dashboard", dashTag:"Ringkasan live",
          dashIntro:"Semua tentang $rkuSOL dalam sekali lihat — pool-nya, para holder-nya, validator Raiku, dan aktivitas terbaru, live dari sumber on-chain publik.",
          dashStakedSub:"SOL di belakang setiap $rkuSOL yang beredar.",
          dashSol:"Harga SOL", dashSolSub:"SOL/USD live (Jupiter).",
          dashTiers:"Tier holder",
          dashValidator:"Validator Raiku", dashLeader:"Slot leader (epoch)", dashValStake:"Stake validator",
          dashValSub:"Stake teraktivasi dan slot leader validator Raiku pada epoch ini, dibaca live on-chain.",
          dashChart:"TVL · 30 hari terakhir", dashTop:"Holder teratas", dashStakes:"Stake terbaru",
          dashViewLb:"Peringkat lengkap →", dashViewAct:"Semua aktivitas →"
        },
        hi: {
          snapBadge:"स्नैपशॉट · 25 नवंबर 2026", footerSnap:"स्नैपशॉट · 25 नवंबर 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · स्टेकिंग खाता", langLabel:"भाषा",
          kicker:"Raiku · Solana पर लिक्विड स्टेकिंग",
          heroTitle:"Raiku के साथ स्टेक किया गया हर SOL, सबके सामने।",
          heroSub:"$rkuSOL, Raiku का लिक्विड स्टेकिंग टोकन है। यह सार्वजनिक पेज बताता है कि इसके पीछे कितना SOL स्टेक है, पूल की कीमत कितनी है, कितने वॉलेट इसे रखते हैं, और लॉन्च के बाद से कुल राशि कैसे बदली — सब सार्वजनिक, सत्यापन योग्य स्रोतों से।",
          statStaked:"कुल स्टेक किया गया SOL",
          heroFigSub:"Raiku के वैलिडेटर पूल के ज़रिए स्टेक किया गया और $rkuSOL द्वारा दर्शाया गया — एक टोकन जो Solana DeFi में लिक्विड रहते हुए कमाई जारी रखता है।",
          statTvl:"कुल लॉक्ड वैल्यू (TVL)", statTvlSub:"स्टेक पूल का अमेरिकी डॉलर मूल्य (DefiLlama)।",
          statHolders:"कुल होल्डर", statHoldersSub:"$rkuSOL रखने वाले वॉलेट (Phantom)।",
          statSupply:"$rkuSOL आपूर्ति", statSupplySub:"प्रचलन में टोकन (Phantom)।",
          statApy:"स्टेकिंग APY", statApySub:"पिछले 10 epoch का वास्तविक यील्ड (Sanctum)।",
          statRate:"विनिमय दर", statRateSub:"प्रति 1 $rkuSOL SOL, स्टेक ÷ आपूर्ति से निहित।",
          statPrice:"$rkuSOL कीमत", statPriceSub:"TVL ÷ आपूर्ति से निहित (DefiLlama, Phantom)।",
          chartTitle:"स्टेकिंग प्रगति", chartTag:"TVL · USD · दैनिक",
          chartIntro:"पूल की कुल लॉक्ड वैल्यू, दिन-दर-दिन, जब से DefiLlama ने 19 सितंबर 2026 को Raiku Staked SOL को ट्रैक करना शुरू किया।",
          range30:"पिछले 30 दिन", rangeAll:"सभी समय", chg30Label:"30-दिन का बदलाव", chg7Label:"7-दिन का बदलाव",
          athNow:"अभी", athOf:"सर्वकालिक उच्चतम का", athHigh:"सर्वकालिक उच्चतम",
          pointsTitle:"होल्डर पॉइंट्स", pointsTag:"फ़ार्मिंग · स्थिति",
          pointsStatusTitle:"अभी तक कोई आधिकारिक पॉइंट्स कार्यक्रम नहीं",
          pointsStatusBody:"इस स्नैपशॉट तक, Raiku $rkuSOL होल्डर्स के लिए कोई सार्वजनिक पॉइंट्स कार्यक्रम नहीं चलाता, और कहीं भी आधिकारिक रूप से कोई पॉइंट्स कुल प्रकाशित नहीं है। आज होल्डर्स जो कमाते हैं वह यील्ड है: ऊपर दिया APY, बढ़ती $rkuSOL विनिमय दर के ज़रिए दिया जाता है। यदि Raiku पॉइंट्स कार्यक्रम की घोषणा करता है, तो वह पहले Raiku के आधिकारिक चैनलों पर आएगा — किसी भी अनाधिकारिक पॉइंट्स दावे से सावधान रहें।",
          trackerTitle:"आपका अपना पॉइंट्स लॉग",
          trackerNote:"उन प्लेटफ़ॉर्म पर पॉइंट्स फ़ार्म कर रहे हैं जो $rkuSOL गतिविधि को पुरस्कृत करते हैं? यहाँ अपना हिसाब रखें। प्रविष्टियाँ केवल तब तक रहती हैं जब तक यह पेज खुला है — कुछ भी सहेजा या कहीं भेजा नहीं जाता।",
          platformLabel:"प्लेटफ़ॉर्म", pointsLabel:"पॉइंट्स", noteLabel:"नोट (वैकल्पिक)", addBtn:"प्रविष्टि जोड़ें",
          optOther:"अन्य", emptyLog:"अभी कोई प्रविष्टि नहीं।", totalPoints:"कुल दर्ज पॉइंट्स", deleteLabel:"हटाएँ",
          aboutTitle:"यील्ड कहाँ से आता है", aboutTag:"$rkuSOL · कमाई",
          aboutIntro:"एक सामान्य लिक्विड स्टेकिंग टोकन मुद्रास्फीति पुरस्कारों से और अधिक से अधिक MEV से कमाता है। $rkuSOL इसके ऊपर तीसरा स्रोत जोड़ता है: Raiku की ब्लॉकस्पेस समन्वय नीलामी का राजस्व।",
          earn1T:"स्टेकिंग पुरस्कार",
          earn1B:"Raiku के वैलिडेटर के साथ स्टेक किया गया SOL, Solana के नेटवर्क मुद्रास्फीति पुरस्कार कमाता है। वैलिडेटर 0% कमीशन और 0% MEV कमीशन लेता है, इसलिए पुरस्कार पूरी तरह स्टेकर्स तक पहुँचते हैं।",
          earn2T:"MEV",
          earn2B:"ब्लॉक बनाते समय वैलिडेटर द्वारा पकड़ा गया अधिकतम निकालने योग्य मूल्य (MEV) पूल के साथ साझा किया जाता है, जिससे समय के साथ $rkuSOL विनिमय दर बढ़ती है।",
          earn3T:"नीलामी राजस्व",
          earn3B:"Raiku, Ahead-of-Time (AOT) और Just-in-Time (JIT) नीलामियों के ज़रिए उन ट्रेडिंग फ़र्मों को गारंटीड ब्लॉकस्पेस बेचता है जिन्हें निश्चित समावेश चाहिए। वह समन्वय राजस्व $rkuSOL होल्डर्स को वापस जाता है — Solana LST के लिए पहली बार।",
          howTitle:"तीन चरणों में स्टेक करें", howTag:"stake.raiku.com",
          step1:"stake.raiku.com खोलें और Phantom या Solflare जैसा Solana वॉलेट जोड़ें।",
          step2:"स्टेक करने के लिए SOL की राशि डालें और पुष्टि करें। बदले में आपको उस दिन की विनिमय दर पर $rkuSOL मिलता है।",
          step3:"कमाने के लिए $rkuSOL रखें, इसे Solana DeFi में उपयोग करें, या उसी पेज से कभी भी SOL में वापस अनस्टेक करें।",
          stakeBtn:"stake.raiku.com पर स्टेक करें", sourcesTitle:"स्रोत",
          srcLlama:"आज का TVL और पूरा दैनिक TVL इतिहास, सर्वकालिक उच्चतम सहित।",
          srcPhantom:"$rkuSOL मिंट की होल्डर संख्या और प्रचलित आपूर्ति।",
          srcSanctum:"पिछले 10 epoch में $rkuSOL का वास्तविक APY।",
          srcRaiku:"Raiku का आधिकारिक स्टेकिंग पेज — कुल स्टेक SOL और लाइव विनिमय दर।",
          srcCompass:"वैलिडेटर प्रोफ़ाइल: कमीशन, अपटाइम और प्रदर्शन।",
          srcBrandName:"ब्रांड",
          srcBrand:"इस पेज के रंग और अक्षर Raiku के आधिकारिक ब्रांड किट का पालन करते हैं: Paper, Ink और Geist।",
          footerLeft:"एक स्वतंत्र सामुदायिक डैशबोर्ड। Raiku से संबद्ध नहीं।",
          chartAria:"अमेरिकी डॉलर में $rkuSOL कुल लॉक्ड वैल्यू का लाइन चार्ट",
          statScore:"कुल होल्डर स्कोर", statScoreSub:"सभी होल्डरों के बैलेंस-दिनों का योग (1 $rkuSOL = 1 पॉइंट प्रति दिन), ऑन-चेन सप्लाई इतिहास से। लाइव बढ़ता है।", liveBadge:"लाइव"
        },
        zh: {
          snapBadge:"快照 · 2026年11月25日", footerSnap:"快照 · 2026年11月25日 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · 质押账本", langLabel:"语言",
          kicker:"Raiku · Solana 流动性质押",
          heroTitle:"质押在 Raiku 的每一枚 SOL，一目了然。",
          heroSub:"$rkuSOL 是 Raiku 的流动性质押代币。本页面公开追踪其背后质押了多少 SOL、资金池价值几何、多少钱包持有它，以及自上线以来总量的变化——全部来自公开、可验证的来源。",
          statStaked:"质押 SOL 总量",
          heroFigSub:"通过 Raiku 验证者池质押，并由 $rkuSOL 代表——这是一种在 Solana DeFi 中保持流动性的同时持续赚取收益的代币。",
          statTvl:"总锁仓价值 (TVL)", statTvlSub:"质押池的美元价值（DefiLlama）。",
          statHolders:"持有人总数", statHoldersSub:"持有 $rkuSOL 的钱包（Phantom）。",
          statSupply:"$rkuSOL 供应量", statSupplySub:"流通中的代币（Phantom）。",
          statApy:"质押年化收益率 (APY)", statApySub:"过去 10 个 epoch 的实际收益（Sanctum）。",
          statRate:"汇率", statRateSub:"每 1 $rkuSOL 对应的 SOL，由质押量 ÷ 供应量推算。",
          statPrice:"$rkuSOL 价格", statPriceSub:"由 TVL ÷ 供应量推算（DefiLlama、Phantom）。",
          chartTitle:"质押进展", chartTag:"TVL · 美元 · 每日",
          chartIntro:"自 DefiLlama 于 2026 年 9 月 19 日开始追踪 Raiku Staked SOL 以来，该池每日的总锁仓价值。",
          range30:"最近 30 天", rangeAll:"全部时间", chg30Label:"30 天变化", chg7Label:"7 天变化",
          athNow:"当前", athOf:"占历史最高点", athHigh:"历史最高点",
          pointsTitle:"持有人积分", pointsTag:"挖分 · 状态",
          pointsStatusTitle:"尚无官方积分计划",
          pointsStatusBody:"截至本快照，Raiku 尚未为 $rkuSOL 持有人推出任何公开积分计划，也没有任何官方渠道公布积分总量。持有人目前赚取的是收益：即上方的 APY，通过不断上升的 $rkuSOL 汇率支付。如果 Raiku 宣布积分计划，消息会首先出现在其官方渠道——请警惕任何非官方的积分说法。",
          trackerTitle:"你自己的积分记录",
          trackerNote:"在奖励 $rkuSOL 活动的平台上刷积分？在这里记录你的总数。条目仅在本页面打开期间存在——不会保存，也不会发送到任何地方。",
          platformLabel:"平台", pointsLabel:"积分", noteLabel:"备注（可选）", addBtn:"添加条目",
          optOther:"其他", emptyLog:"暂无条目。", totalPoints:"已记录积分总计", deleteLabel:"删除",
          aboutTitle:"收益从何而来", aboutTag:"$rkuSOL · 收益来源",
          aboutIntro:"普通的流动性质押代币靠通胀奖励赚钱，最多再加上 MEV。$rkuSOL 在此之上叠加了第三个来源：Raiku 区块空间协调拍卖的收入。",
          earn1T:"质押奖励",
          earn1B:"质押在 Raiku 验证者的 SOL 可赚取 Solana 网络通胀奖励。该验证者收取 0% 佣金和 0% MEV 佣金，因此奖励全额传递给质押者。",
          earn2T:"MEV",
          earn2B:"验证者在出块时捕获的最大可提取价值 (MEV) 会与资金池分享，从而随着时间推移推高 $rkuSOL 的汇率。",
          earn3T:"拍卖收入",
          earn3B:"Raiku 通过提前 (AOT) 和即时 (JIT) 拍卖，向需要确定性上链的交易公司出售有保证的区块空间。这笔协调收入回流给 $rkuSOL 持有人——这在 Solana LST 中尚属首例。",
          howTitle:"三步完成质押", howTag:"stake.raiku.com",
          step1:"打开 stake.raiku.com 并连接 Phantom 或 Solflare 等 Solana 钱包。",
          step2:"输入要质押的 SOL 数量并确认。你将按当日汇率收到 $rkuSOL。",
          step3:"持有 $rkuSOL 赚取收益、在 Solana DeFi 中使用它，或随时在同一页面取消质押换回 SOL。",
          stakeBtn:"在 stake.raiku.com 质押", sourcesTitle:"来源",
          srcLlama:"今日 TVL 及完整的每日 TVL 历史，包括历史最高点。",
          srcPhantom:"$rkuSOL 铸币的持有人数量和流通供应量。",
          srcSanctum:"$rkuSOL 过去 10 个 epoch 的实际 APY。",
          srcRaiku:"Raiku 官方质押页面——质押 SOL 总量和实时汇率。",
          srcCompass:"验证者资料：佣金、在线率和表现。",
          srcBrandName:"品牌",
          srcBrand:"本页面的颜色和字体遵循 Raiku 官方品牌套件：Paper、Ink 和 Geist。",
          footerLeft:"独立的社区仪表板。与 Raiku 无隶属关系。",
          chartAria:"$rkuSOL 美元总锁仓价值折线图",
          statScore:"持有人总分", statScoreSub:"所有持有人的余额天数总和（1 $rkuSOL = 每天 1 分），来自链上供应历史。实时增长。", liveBadge:"实时"
        }
      };
      Object.assign(I18N, {
        th: {
          snapBadge:"ภาพรวม · 25 พ.ย. 2026", footerSnap:"ภาพรวม · 25 พ.ย. 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · บัญชีสเตกกิ้ง", langLabel:"ภาษา",
          kicker:"Raiku · ลิควิดสเตกกิ้งบน Solana",
          heroTitle:"ทุก SOL ที่สเตกกับ Raiku เปิดเผยต่อสาธารณะ",
          heroSub:"$rkuSOL คือโทเคนลิควิดสเตกกิ้งของ Raiku หน้านี้ติดตามว่ามี SOL สเตกอยู่เบื้องหลังเท่าใด พูลมีมูลค่าเท่าใด มีวอลเล็ตถืออยู่กี่ใบ และยอดรวมเปลี่ยนแปลงอย่างไรตั้งแต่เปิดตัว — ทั้งหมดจากแหล่งข้อมูลสาธารณะที่ตรวจสอบได้",
          statStaked:"SOL ที่สเตกทั้งหมด",
          heroFigSub:"สเตกผ่านพูลผู้ตรวจสอบ (validator) ของ Raiku และแทนด้วย $rkuSOL — โทเคนที่ยังสร้างผลตอบแทนขณะที่คงสภาพคล่องทั่ว DeFi ของ Solana",
          statTvl:"มูลค่ารวมที่ล็อก (TVL)", statTvlSub:"มูลค่าพูลสเตกในสกุลเงินดอลลาร์สหรัฐ (DefiLlama)",
          statHolders:"ผู้ถือทั้งหมด", statHoldersSub:"วอลเล็ตที่ถือ $rkuSOL (Phantom)",
          statSupply:"อุปทาน $rkuSOL", statSupplySub:"โทเคนที่หมุนเวียนอยู่ (Phantom)",
          statApy:"APY จากการสเตก", statApySub:"ผลตอบแทนจริงในช่วง 10 epoch ล่าสุด (Sanctum)",
          statRate:"อัตราแลกเปลี่ยน", statRateSub:"SOL ต่อ 1 $rkuSOL คำนวณจากยอดสเตก ÷ อุปทาน",
          statPrice:"ราคา $rkuSOL", statPriceSub:"คำนวณจาก TVL ÷ อุปทาน (DefiLlama, Phantom)",
          chartTitle:"ความคืบหน้าการสเตก", chartTag:"TVL · USD · รายวัน",
          chartIntro:"มูลค่ารวมที่ล็อกของพูล วันต่อวัน นับตั้งแต่ DefiLlama เริ่มติดตาม Raiku Staked SOL เมื่อ 19 กันยายน 2026",
          range30:"30 วันล่าสุด", rangeAll:"ทั้งหมด", chg30Label:"เปลี่ยนแปลง 30 วัน", chg7Label:"เปลี่ยนแปลง 7 วัน",
          athNow:"ตอนนี้", athOf:"ของจุดสูงสุดตลอดกาล", athHigh:"จุดสูงสุดตลอดกาล",
          pointsTitle:"คะแนนของผู้ถือ", pointsTag:"การฟาร์ม · สถานะ",
          pointsStatusTitle:"ยังไม่มีโปรแกรมคะแนนอย่างเป็นทางการ",
          pointsStatusBody:"ณ ภาพรวมนี้ Raiku ยังไม่มีโปรแกรมคะแนนสาธารณะสำหรับผู้ถือ $rkuSOL และไม่มีการเผยแพร่ยอดคะแนนรวมที่ใดอย่างเป็นทางการ สิ่งที่ผู้ถือได้รับในวันนี้คือผลตอบแทน: APY ด้านบน ซึ่งจ่ายผ่านอัตราแลกเปลี่ยน $rkuSOL ที่เพิ่มขึ้น หาก Raiku ประกาศโปรแกรมคะแนน จะปรากฏบนช่องทางทางการของ Raiku ก่อน — โปรดระวังการอ้างคะแนนที่ไม่เป็นทางการ",
          trackerTitle:"บันทึกคะแนนของคุณเอง",
          trackerNote:"กำลังฟาร์มคะแนนบนแพลตฟอร์มที่ให้รางวัลกิจกรรม $rkuSOL อยู่หรือ? จดยอดรวมไว้ที่นี่ รายการจะอยู่เฉพาะขณะที่หน้านี้เปิดอยู่ — ไม่มีการบันทึกหรือส่งไปที่ใด",
          platformLabel:"แพลตฟอร์ม", pointsLabel:"คะแนน", noteLabel:"หมายเหตุ (ไม่บังคับ)", addBtn:"เพิ่มรายการ",
          optOther:"อื่น ๆ", emptyLog:"ยังไม่มีรายการ", totalPoints:"คะแนนรวมที่บันทึก", deleteLabel:"ลบ",
          aboutTitle:"ผลตอบแทนมาจากไหน", aboutTag:"$rkuSOL · รายได้",
          aboutIntro:"โทเคนลิควิดสเตกกิ้งทั่วไปสร้างรายได้จากรางวัลเงินเฟ้อ และอย่างมากก็ MEV ส่วน $rkuSOL เพิ่มแหล่งที่สามไว้ด้านบน: รายได้จากการประมูลประสานงานพื้นที่บล็อกของ Raiku",
          earn1T:"รางวัลการสเตก",
          earn1B:"SOL ที่สเตกกับผู้ตรวจสอบของ Raiku จะได้รับรางวัลเงินเฟ้อของเครือข่าย Solana ผู้ตรวจสอบคิดค่าคอมมิชชัน 0% และค่าคอมมิชชัน MEV 0% รางวัลจึงส่งถึงผู้สเตกเต็มจำนวน",
          earn2T:"MEV",
          earn2B:"มูลค่าสูงสุดที่สกัดได้ (MEV) ที่ผู้ตรวจสอบจับได้ขณะสร้างบล็อก จะถูกแบ่งปันกับพูล ทำให้อัตราแลกเปลี่ยน $rkuSOL สูงขึ้นตามเวลา",
          earn3T:"รายได้จากการประมูล",
          earn3B:"Raiku ขายพื้นที่บล็อกที่มีการรับประกันผ่านการประมูล Ahead-of-Time (AOT) และ Just-in-Time (JIT) ให้กับบริษัทเทรดที่ต้องการความแน่นอนในการเข้าบล็อก รายได้จากการประสานงานนั้นไหลกลับสู่ผู้ถือ $rkuSOL — เป็นครั้งแรกสำหรับ LST บน Solana",
          howTitle:"สเตกในสามขั้นตอน", howTag:"stake.raiku.com",
          step1:"เปิด stake.raiku.com และเชื่อมต่อวอลเล็ต Solana เช่น Phantom หรือ Solflare",
          step2:"ใส่จำนวน SOL ที่ต้องการสเตกและยืนยัน คุณจะได้รับ $rkuSOL ตอบแทนตามอัตราแลกเปลี่ยนของวันนั้น",
          step3:"ถือ $rkuSOL เพื่อรับผลตอบแทน ใช้ทั่ว DeFi ของ Solana หรือถอนสเตกกลับเป็น SOL ได้ทุกเมื่อจากหน้าเดียวกัน",
          stakeBtn:"สเตกที่ stake.raiku.com", sourcesTitle:"แหล่งข้อมูล",
          srcLlama:"TVL วันนี้และประวัติ TVL รายวันทั้งหมด รวมถึงจุดสูงสุดตลอดกาล",
          srcPhantom:"จำนวนผู้ถือและอุปทานหมุนเวียนของเหรียญ $rkuSOL",
          srcSanctum:"APY จริงของ $rkuSOL ในช่วง 10 epoch ล่าสุด",
          srcRaiku:"หน้าสเตกอย่างเป็นทางการของ Raiku — SOL ที่สเตกทั้งหมดและอัตราแลกเปลี่ยนแบบสด",
          srcCompass:"โปรไฟล์ผู้ตรวจสอบ: ค่าคอมมิชชัน เวลาออนไลน์ และประสิทธิภาพ",
          srcBrandName:"แบรนด์",
          srcBrand:"สีและตัวอักษรของหน้านี้เป็นไปตามชุดแบรนด์ทางการของ Raiku: Paper, Ink และ Geist",
          footerLeft:"แดชบอร์ดชุมชนอิสระ ไม่ได้มีส่วนเกี่ยวข้องกับ Raiku",
          chartAria:"แผนภูมิเส้นแสดงมูลค่ารวมที่ล็อกของ $rkuSOL ในสกุลเงินดอลลาร์สหรัฐ",
          statScore:"คะแนนรวมของผู้ถือ", statScoreSub:"ผลรวมวันคงเหลือของผู้ถือทุกคน (1 $rkuSOL = 1 คะแนนต่อวัน) จากประวัติอุปทานบนเชน เพิ่มขึ้นแบบเรียลไทม์", liveBadge:"สด"
        },
        vi: {
          snapBadge:"Ảnh chụp · 25 thg 11, 2026", footerSnap:"ẢNH CHỤP · 25 THG 11, 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · SỔ STAKING", langLabel:"Ngôn ngữ",
          kicker:"Raiku · Staking thanh khoản trên Solana",
          heroTitle:"Mọi SOL được stake với Raiku, công khai minh bạch.",
          heroSub:"$rkuSOL là token staking thanh khoản của Raiku. Trang công khai này theo dõi có bao nhiêu SOL được stake đằng sau nó, pool trị giá bao nhiêu, bao nhiêu ví đang nắm giữ, và tổng số đã thay đổi thế nào kể từ khi ra mắt — tất cả từ các nguồn công khai, có thể kiểm chứng.",
          statStaked:"Tổng SOL đã stake",
          heroFigSub:"Được stake qua pool validator của Raiku và đại diện bởi $rkuSOL — một token vẫn sinh lời trong khi giữ tính thanh khoản khắp DeFi Solana.",
          statTvl:"Tổng giá trị bị khóa (TVL)", statTvlSub:"Giá trị pool staking theo đô la Mỹ (DefiLlama).",
          statHolders:"Tổng số holder", statHoldersSub:"Số ví đang nắm giữ $rkuSOL (Phantom).",
          statSupply:"Nguồn cung $rkuSOL", statSupplySub:"Token đang lưu hành (Phantom).",
          statApy:"APY staking", statApySub:"Lợi suất thực tế trong 10 epoch gần nhất (Sanctum).",
          statRate:"Tỷ giá", statRateSub:"SOL trên 1 $rkuSOL, suy ra từ stake ÷ nguồn cung.",
          statPrice:"Giá $rkuSOL", statPriceSub:"Suy ra từ TVL ÷ nguồn cung (DefiLlama, Phantom).",
          chartTitle:"Tiến trình staking", chartTag:"TVL · USD · Hàng ngày",
          chartIntro:"Tổng giá trị bị khóa của pool, theo từng ngày, kể từ khi DefiLlama bắt đầu theo dõi Raiku Staked SOL vào 19 tháng 9 năm 2026.",
          range30:"30 ngày gần nhất", rangeAll:"Toàn bộ thời gian", chg30Label:"Thay đổi 30 ngày", chg7Label:"Thay đổi 7 ngày",
          athNow:"Hiện tại", athOf:"so với đỉnh mọi thời đại", athHigh:"Đỉnh mọi thời đại",
          pointsTitle:"Điểm của holder", pointsTag:"Farming · Trạng thái",
          pointsStatusTitle:"Chưa có chương trình điểm chính thức",
          pointsStatusBody:"Tính đến ảnh chụp này, Raiku chưa chạy chương trình điểm công khai nào cho holder $rkuSOL, và không có tổng điểm nào được công bố chính thức ở bất cứ đâu. Thứ holder kiếm được hôm nay là lợi suất: APY ở trên, được trả qua tỷ giá $rkuSOL tăng dần. Nếu Raiku công bố chương trình điểm, thông tin sẽ xuất hiện đầu tiên trên các kênh chính thức của Raiku — hãy cảnh giác với mọi tuyên bố điểm không chính thức.",
          trackerTitle:"Nhật ký điểm của riêng bạn",
          trackerNote:"Đang farm điểm trên các nền tảng thưởng cho hoạt động $rkuSOL? Ghi lại tổng số của bạn tại đây. Các mục chỉ tồn tại khi trang này đang mở — không có gì được lưu hay gửi đi đâu cả.",
          platformLabel:"Nền tảng", pointsLabel:"Điểm", noteLabel:"Ghi chú (tùy chọn)", addBtn:"Thêm mục",
          optOther:"Khác", emptyLog:"Chưa có mục nào.", totalPoints:"Tổng điểm đã ghi", deleteLabel:"Xóa",
          aboutTitle:"Lợi suất đến từ đâu", aboutTag:"$rkuSOL · Thu nhập",
          aboutIntro:"Một token staking thanh khoản thông thường kiếm từ phần thưởng lạm phát và, tối đa, MEV. $rkuSOL xếp thêm nguồn thứ ba lên trên: doanh thu từ các phiên đấu giá điều phối blockspace của Raiku.",
          earn1T:"Phần thưởng staking",
          earn1B:"SOL stake với validator của Raiku kiếm phần thưởng lạm phát của mạng Solana. Validator thu 0% hoa hồng và 0% hoa hồng MEV, nên phần thưởng đến tay người stake trọn vẹn.",
          earn2T:"MEV",
          earn2B:"Giá trị trích xuất tối đa (MEV) mà validator thu được khi tạo block được chia sẻ với pool, nâng tỷ giá $rkuSOL theo thời gian.",
          earn3T:"Doanh thu đấu giá",
          earn3B:"Raiku bán blockspace được đảm bảo qua đấu giá Ahead-of-Time (AOT) và Just-in-Time (JIT) cho các công ty giao dịch cần được đưa vào block một cách chắc chắn. Doanh thu điều phối đó chảy ngược về holder $rkuSOL — lần đầu tiên đối với một LST trên Solana.",
          howTitle:"Stake trong ba bước", howTag:"stake.raiku.com",
          step1:"Mở stake.raiku.com và kết nối ví Solana như Phantom hoặc Solflare.",
          step2:"Nhập số SOL muốn stake và xác nhận. Bạn nhận lại $rkuSOL theo tỷ giá của ngày hôm đó.",
          step3:"Nắm giữ $rkuSOL để kiếm lợi suất, dùng khắp DeFi Solana, hoặc unstake về SOL bất cứ lúc nào ngay trên cùng trang.",
          stakeBtn:"Stake tại stake.raiku.com", sourcesTitle:"Nguồn",
          srcLlama:"TVL hôm nay và toàn bộ lịch sử TVL hàng ngày, bao gồm đỉnh mọi thời đại.",
          srcPhantom:"Số holder và nguồn cung lưu hành của mint $rkuSOL.",
          srcSanctum:"APY thực tế của $rkuSOL trong 10 epoch gần nhất.",
          srcRaiku:"Trang staking chính thức của Raiku — tổng SOL đã stake và tỷ giá trực tiếp.",
          srcCompass:"Hồ sơ validator: hoa hồng, thời gian hoạt động và hiệu suất.",
          srcBrandName:"Thương hiệu",
          srcBrand:"Màu sắc và kiểu chữ của trang này tuân theo bộ nhận diện thương hiệu chính thức của Raiku: Paper, Ink và Geist.",
          footerLeft:"Một bảng điều khiển cộng đồng độc lập. Không liên kết với Raiku.",
          chartAria:"Biểu đồ đường tổng giá trị bị khóa của $rkuSOL theo đô la Mỹ",
          statScore:"Tổng điểm holder", statScoreSub:"Tổng số ngày-số dư của mọi holder (1 $rkuSOL = 1 điểm mỗi ngày), từ lịch sử nguồn cung on-chain. Tăng trực tiếp.", liveBadge:"Trực tiếp"
        },
        ru: {
          snapBadge:"Снимок · 25 ноя 2026", footerSnap:"СНИМОК · 25 НОЯ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ЖУРНАЛ СТЕЙКИНГА", langLabel:"Язык",
          kicker:"Raiku · Ликвидный стейкинг на Solana",
          heroTitle:"Каждый SOL, застейканный в Raiku, — на виду.",
          heroSub:"$rkuSOL — токен ликвидного стейкинга Raiku. Эта публичная страница показывает, сколько SOL застейкано за ним, сколько стоит пул, сколько кошельков его держат и как итог менялся с запуска — всё из публичных, проверяемых источников.",
          statStaked:"Всего застейкано SOL",
          heroFigSub:"Застейкано через пул валидатора Raiku и представлено токеном $rkuSOL — токеном, который продолжает приносить доход, оставаясь ликвидным во всём DeFi Solana.",
          statTvl:"Общая заблокированная стоимость (TVL)", statTvlSub:"Стоимость пула стейкинга в долларах США (DefiLlama).",
          statHolders:"Всего держателей", statHoldersSub:"Кошельки, держащие $rkuSOL (Phantom).",
          statSupply:"Предложение $rkuSOL", statSupplySub:"Токены в обращении (Phantom).",
          statApy:"APY стейкинга", statApySub:"Реализованная доходность за последние 10 эпох (Sanctum).",
          statRate:"Обменный курс", statRateSub:"SOL за 1 $rkuSOL, выведено из стейк ÷ предложение.",
          statPrice:"Цена $rkuSOL", statPriceSub:"Выведено из TVL ÷ предложение (DefiLlama, Phantom).",
          chartTitle:"Прогресс стейкинга", chartTag:"TVL · USD · Ежедневно",
          chartIntro:"Общая заблокированная стоимость пула по дням — с 19 сентября 2026 года, когда DefiLlama начал отслеживать Raiku Staked SOL.",
          range30:"Последние 30 дней", rangeAll:"За всё время", chg30Label:"Изменение за 30 дней", chg7Label:"Изменение за 7 дней",
          athNow:"Сейчас", athOf:"от исторического максимума", athHigh:"Исторический максимум",
          pointsTitle:"Баллы держателей", pointsTag:"Фарминг · Статус",
          pointsStatusTitle:"Официальной программы баллов пока нет",
          pointsStatusBody:"На момент этого снимка Raiku не ведёт публичной программы баллов для держателей $rkuSOL, и нигде официально не опубликовано итоговое число баллов. Сегодня держатели зарабатывают доходность: APY выше, выплачиваемый через растущий обменный курс $rkuSOL. Если Raiku объявит программу баллов, она сначала появится на официальных каналах Raiku — относитесь к любым неофициальным заявлениям о баллах с осторожностью.",
          trackerTitle:"Ваш собственный журнал баллов",
          trackerNote:"Фармите баллы на платформах, которые вознаграждают активность с $rkuSOL? Ведите подсчёт здесь. Записи живут только пока открыта эта страница — ничего не сохраняется и никуда не отправляется.",
          platformLabel:"Платформа", pointsLabel:"Баллы", noteLabel:"Заметка (необязательно)", addBtn:"Добавить запись",
          optOther:"Другое", emptyLog:"Записей пока нет.", totalPoints:"Всего записано баллов", deleteLabel:"Удалить",
          aboutTitle:"Откуда берётся доходность", aboutTag:"$rkuSOL · Доход",
          aboutIntro:"Обычный токен ликвидного стейкинга зарабатывает на инфляционных наградах и, в лучшем случае, на MEV. $rkuSOL добавляет сверху третий источник: выручку аукционов координации блочного пространства Raiku.",
          earn1T:"Награды за стейкинг",
          earn1B:"SOL, застейканный у валидатора Raiku, зарабатывает инфляционные награды сети Solana. Валидатор берёт 0% комиссии и 0% комиссии MEV, поэтому награды полностью достаются стейкерам.",
          earn2T:"MEV",
          earn2B:"Максимальная извлекаемая стоимость (MEV), которую валидатор получает при создании блоков, делится с пулом, со временем повышая обменный курс $rkuSOL.",
          earn3T:"Выручка аукционов",
          earn3B:"Raiku продаёт гарантированное блочное пространство через аукционы Ahead-of-Time (AOT) и Just-in-Time (JIT) торговым фирмам, которым нужно гарантированное включение в блок. Эта координационная выручка возвращается держателям $rkuSOL — впервые для LST на Solana.",
          howTitle:"Стейкинг в три шага", howTag:"stake.raiku.com",
          step1:"Откройте stake.raiku.com и подключите кошелёк Solana, например Phantom или Solflare.",
          step2:"Введите сумму SOL для стейкинга и подтвердите. Взамен вы получите $rkuSOL по курсу дня.",
          step3:"Держите $rkuSOL и зарабатывайте, используйте его в DeFi Solana или в любой момент выведите обратно в SOL на той же странице.",
          stakeBtn:"Стейкать на stake.raiku.com", sourcesTitle:"Источники",
          srcLlama:"TVL на сегодня и полная ежедневная история TVL, включая исторический максимум.",
          srcPhantom:"Число держателей и оборотное предложение минта $rkuSOL.",
          srcSanctum:"Реализованный APY $rkuSOL за последние 10 эпох.",
          srcRaiku:"Официальная страница стейкинга Raiku — всего застейкано SOL и живой обменный курс.",
          srcCompass:"Профиль валидатора: комиссия, аптайм и производительность.",
          srcBrandName:"Бренд",
          srcBrand:"Цвета и типографика этой страницы следуют официальному бренд-киту Raiku: Paper, Ink и Geist.",
          footerLeft:"Независимая панель сообщества. Не аффилирована с Raiku.",
          chartAria:"Линейный график общей заблокированной стоимости $rkuSOL в долларах США",
          statScore:"Общий счёт держателей", statScoreSub:"Сумма баланс-дней всех держателей (1 $rkuSOL = 1 очко в день) из истории предложения в сети. Растёт в реальном времени.", liveBadge:"В реальном времени"
        },
        sw: {
          snapBadge:"Picha ya data · 25 Nov 2026", footerSnap:"PICHA YA DATA · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · DAFTARI LA STAKING", langLabel:"Lugha",
          kicker:"Raiku · Staking ya ukwasi kwenye Solana",
          heroTitle:"Kila SOL iliyowekwa staking Raiku, iko wazi kwa wote.",
          heroSub:"$rkuSOL ni tokeni ya staking ya ukwasi ya Raiku. Ukurasa huu wa umma unafuatilia SOL ngapi ziko staking nyuma yake, thamani ya pool, pochi ngapi zinaiholdi, na jumla imebadilikaje tangu kuzinduliwa — yote kutoka vyanzo vya umma vinavyoweza kuthibitishwa.",
          statStaked:"Jumla ya SOL zilizowekwa staking",
          heroFigSub:"Zimewekwa staking kupitia pool ya validator ya Raiku na kuwakilishwa na $rkuSOL — tokeni inayoendelea kupata mapato huku ikibaki na ukwasi katika DeFi yote ya Solana.",
          statTvl:"Thamani yote iliyofungwa (TVL)", statTvlSub:"Thamani ya pool ya staking kwa dola za Marekani (DefiLlama).",
          statHolders:"Jumla ya waholdi", statHoldersSub:"Pochi zinazoholdi $rkuSOL (Phantom).",
          statSupply:"Ugavi wa $rkuSOL", statSupplySub:"Tokeni zilizoko kwenye mzunguko (Phantom).",
          statApy:"APY ya staking", statApySub:"Mapato halisi ya epoch 10 zilizopita (Sanctum).",
          statRate:"Kiwango cha kubadilisha", statRateSub:"SOL kwa $rkuSOL 1, kinachotokana na staking ÷ ugavi.",
          statPrice:"Bei ya $rkuSOL", statPriceSub:"Inayotokana na TVL ÷ ugavi (DefiLlama, Phantom).",
          chartTitle:"Maendeleo ya staking", chartTag:"TVL · USD · Kila siku",
          chartIntro:"Thamani yote iliyofungwa ya pool, siku baada ya siku, tangu DefiLlama ilipoanza kufuatilia Raiku Staked SOL tarehe 19 Septemba 2026.",
          range30:"Siku 30 zilizopita", rangeAll:"Wakati wote", chg30Label:"Mabadiliko ya siku 30", chg7Label:"Mabadiliko ya siku 7",
          athNow:"Sasa", athOf:"ya kiwango cha juu zaidi cha wakati wote", athHigh:"Kiwango cha juu zaidi cha wakati wote",
          pointsTitle:"Pointi za waholdi", pointsTag:"Farming · Hali",
          pointsStatusTitle:"Hakuna programu rasmi ya pointi — bado",
          pointsStatusBody:"Kufikia picha hii ya data, Raiku haina programu ya pointi ya umma kwa waholdi wa $rkuSOL, na hakuna jumla ya pointi iliyochapishwa rasmi popote. Waholdi wanachopata leo ni mapato: APY iliyo juu, inayolipwa kupitia kiwango cha kubadilisha cha $rkuSOL kinachopanda. Raiku ikitangaza programu ya pointi, itaonekana kwanza kwenye chaneli rasmi za Raiku — kuwa mwangalifu na madai yoyote ya pointi yasiyo rasmi.",
          trackerTitle:"Kumbukumbu yako ya pointi",
          trackerNote:"Unafarm pointi kwenye mifumo inayozawadia shughuli za $rkuSOL? Weka jumla yako hapa. Maingizo yanabaki tu ukurasa huu ukiwa wazi — hakuna kinachohifadhiwa au kutumwa popote.",
          platformLabel:"Jukwaa", pointsLabel:"Pointi", noteLabel:"Maelezo (si lazima)", addBtn:"Ongeza ingizo",
          optOther:"Nyingine", emptyLog:"Hakuna maingizo bado.", totalPoints:"Jumla ya pointi zilizorekodiwa", deleteLabel:"Futa",
          aboutTitle:"Mapato yanatoka wapi", aboutTag:"$rkuSOL · Mapato",
          aboutIntro:"Tokeni ya kawaida ya staking ya ukwasi hupata mapato kutoka zawadi za mfumuko wa bei na, kwa upeo, MEV. $rkuSOL huongeza chanzo cha tatu juu yake: mapato ya minada ya uratibu wa nafasi ya block ya Raiku.",
          earn1T:"Zawadi za staking",
          earn1B:"SOL zilizowekwa staking kwa validator ya Raiku hupata zawadi za mfumuko wa bei za mtandao wa Solana. Validator hutoza kamisheni 0% na kamisheni ya MEV 0%, hivyo zawadi huwafikia wastaker kikamilifu.",
          earn2T:"MEV",
          earn2B:"Thamani ya juu zaidi inayoweza kutolewa (MEV) inayokamatwa na validator wakati wa kutengeneza block hugawanywa na pool, ikipandisha kiwango cha kubadilisha cha $rkuSOL kadri muda unavyokwenda.",
          earn3T:"Mapato ya mnada",
          earn3B:"Raiku huuza nafasi ya block yenye uhakika kupitia minada ya Ahead-of-Time (AOT) na Just-in-Time (JIT) kwa makampuni ya biashara yanayohitaji uhakika wa kuingizwa kwenye block. Mapato hayo ya uratibu hurudi kwa waholdi wa $rkuSOL — mara ya kwanza kwa LST ya Solana.",
          howTitle:"Weka staking kwa hatua tatu", howTag:"stake.raiku.com",
          step1:"Fungua stake.raiku.com na uunganishe pochi ya Solana kama Phantom au Solflare.",
          step2:"Weka kiasi cha SOL cha kuweka staking na uthibitishe. Utapokea $rkuSOL badala yake, kwa kiwango cha kubadilisha cha siku hiyo.",
          step3:"Shika $rkuSOL ili kupata mapato, itumie katika DeFi yote ya Solana, au iondoe staking kurudi SOL wakati wowote kutoka ukurasa huo huo.",
          stakeBtn:"Weka staking kwenye stake.raiku.com", sourcesTitle:"Vyanzo",
          srcLlama:"TVL ya leo na historia kamili ya TVL ya kila siku, ikijumuisha kiwango cha juu zaidi cha wakati wote.",
          srcPhantom:"Idadi ya waholdi na ugavi unaozunguka wa mint ya $rkuSOL.",
          srcSanctum:"APY halisi ya $rkuSOL kwa epoch 10 zilizopita.",
          srcRaiku:"Ukurasa rasmi wa staking wa Raiku — jumla ya SOL zilizowekwa staking na kiwango cha kubadilisha cha moja kwa moja.",
          srcCompass:"Wasifu wa validator: kamisheni, muda wa kuwaka na utendaji.",
          srcBrandName:"Chapa",
          srcBrand:"Rangi na herufi za ukurasa huu hufuata kit rasmi cha chapa cha Raiku: Paper, Ink na Geist.",
          footerLeft:"Dashibodi huru ya jamii. Haihusiani na Raiku.",
          chartAria:"Chati ya mstari ya thamani yote iliyofungwa ya $rkuSOL kwa dola za Marekani",
          statScore:"Jumla ya alama za waholdi", statScoreSub:"Jumla ya siku-saldio za waholdi wote (1 $rkuSOL = pointi 1 kwa siku), kutoka historia ya ugavi wa on-chain. Inakua moja kwa moja.", liveBadge:"Moja kwa moja"
        },
        ha: {
          snapBadge:"Hoton bayanai · 25 Nuwamba 2026", footerSnap:"HOTON BAYANAI · 25 NUWAMBA 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · LITTAFIN STAKING", langLabel:"Harshe",
          kicker:"Raiku · Liquid staking a Solana",
          heroTitle:"Kowane SOL da aka yi staking a Raiku, a bayyane yake ga kowa.",
          heroSub:"$rkuSOL shi ne token na liquid staking na Raiku. Wannan shafi na jama'a yana bin diddigin SOL nawa aka yi staking a bayansa, darajar pool, wallet nawa ke riƙe da shi, da yadda jimillar ta canza tun ƙaddamarwa — duka daga tushen bayanai na jama'a da za a iya tabbatarwa.",
          statStaked:"Jimillar SOL da aka yi staking",
          heroFigSub:"An yi staking ta cikin pool na validator na Raiku, $rkuSOL ke wakiltarsa — token da ke ci gaba da samun kuɗi yayin da yake da ruwa a duk DeFi na Solana.",
          statTvl:"Jimillar darajar da aka kulle (TVL)", statTvlSub:"Darajar pool na staking a dalar Amurka (DefiLlama).",
          statHolders:"Jimillar masu riƙewa", statHoldersSub:"Wallet da ke riƙe da $rkuSOL (Phantom).",
          statSupply:"Wadatar $rkuSOL", statSupplySub:"Token da ke yawo (Phantom).",
          statApy:"APY na staking", statApySub:"Ribar da aka samu a epoch 10 da suka gabata (Sanctum).",
          statRate:"Farashin musaya", statRateSub:"SOL ga kowane $rkuSOL 1, daga staking ÷ wadata.",
          statPrice:"Farashin $rkuSOL", statPriceSub:"Daga TVL ÷ wadata (DefiLlama, Phantom).",
          chartTitle:"Ci gaban staking", chartTag:"TVL · USD · Kullum",
          chartIntro:"Jimillar darajar da aka kulle ta pool, rana bayan rana, tun lokacin da DefiLlama ya fara bin Raiku Staked SOL a ranar 19 ga Satumba 2026.",
          range30:"Kwanaki 30 da suka gabata", rangeAll:"Duk lokaci", chg30Label:"Canjin kwanaki 30", chg7Label:"Canjin kwanaki 7",
          athNow:"Yanzu", athOf:"na mafi girma a kowane lokaci", athHigh:"Mafi girma a kowane lokaci",
          pointsTitle:"Maki na masu riƙewa", pointsTag:"Farming · Matsayi",
          pointsStatusTitle:"Babu shirin maki na hukuma — tukuna",
          pointsStatusBody:"Ya zuwa wannan hoton bayanai, Raiku ba ta da shirin maki na jama'a ga masu riƙe $rkuSOL, kuma babu jimillar maki da aka wallafa a hukuma a ko'ina. Abin da masu riƙewa ke samu yau shi ne riba: APY da ke sama, ana biya ta farashin musaya na $rkuSOL da ke tashi. Idan Raiku ta sanar da shirin maki, zai fara bayyana a tashoshin hukuma na Raiku — ku yi hattara da kowane iƙirarin maki da ba na hukuma ba.",
          trackerTitle:"Littafin makinka na kanka",
          trackerNote:"Kana farming maki a dandamali da ke ba da lada ga ayyukan $rkuSOL? Ka rubuta jimillarka a nan. Shigarwa na nan ne kawai yayin da wannan shafi yake a buɗe — ba a adana komai kuma ba a aika komai ko'ina.",
          platformLabel:"Dandamali", pointsLabel:"Maki", noteLabel:"Bayani (na zaɓi)", addBtn:"Ƙara shigarwa",
          optOther:"Sauran", emptyLog:"Babu shigarwa tukuna.", totalPoints:"Jimillar maki da aka rubuta", deleteLabel:"Goge",
          aboutTitle:"Daga ina riba ke fitowa", aboutTag:"$rkuSOL · Kuɗin shiga",
          aboutIntro:"Token na liquid staking na yau da kullun yana samun kuɗi daga ladan hauhawar farashi da, a mafi girma, MEV. $rkuSOL ya tara tushe na uku a kai: kuɗin shiga na gwanjan daidaita blockspace na Raiku.",
          earn1T:"Ladan staking",
          earn1B:"SOL da aka yi staking da validator na Raiku yana samun ladan hauhawar farashi na hanyar sadarwa ta Solana. Validator yana cajin kamishan 0% da kamishan MEV 0%, don haka lada na isa ga masu staking gaba ɗaya.",
          earn2T:"MEV",
          earn2B:"Mafi girman darajar da za a iya fitarwa (MEV) da validator ke kamawa yayin da yake samar da block ana raba ta da pool, yana ɗaga farashin musaya na $rkuSOL a kan lokaci.",
          earn3T:"Kuɗin shiga na gwanjo",
          earn3B:"Raiku yana sayar da blockspace mai garantin ta gwanjan Ahead-of-Time (AOT) da Just-in-Time (JIT) ga kamfanonin ciniki da ke buƙatar tabbacin shiga block. Wannan kuɗin shiga na daidaitawa yana komawa ga masu riƙe $rkuSOL — na farko ga LST na Solana.",
          howTitle:"Yi staking a matakai uku", howTag:"stake.raiku.com",
          step1:"Buɗe stake.raiku.com ka haɗa wallet na Solana kamar Phantom ko Solflare.",
          step2:"Shigar da adadin SOL da za ka yi staking ka tabbatar. Za ka karɓi $rkuSOL a madadinsa, a farashin musaya na ranar.",
          step3:"Riƙe $rkuSOL don samun riba, yi amfani da shi a duk DeFi na Solana, ko ka cire staking ka koma SOL a kowane lokaci daga shafi guda.",
          stakeBtn:"Yi staking a stake.raiku.com", sourcesTitle:"Tushen bayanai",
          srcLlama:"TVL na yau da cikakken tarihin TVL na kullum, ciki har da mafi girma a kowane lokaci.",
          srcPhantom:"Adadin masu riƙewa da wadata mai yawo na mint na $rkuSOL.",
          srcSanctum:"APY da aka samu na $rkuSOL a epoch 10 da suka gabata.",
          srcRaiku:"Shafin staking na hukuma na Raiku — jimillar SOL da aka yi staking da farashin musaya na kai tsaye.",
          srcCompass:"Bayanin validator: kamishan, lokacin aiki da aiki.",
          srcBrandName:"Alama",
          srcBrand:"Lauyoyin wannan shafi da haruffansa suna bin kit na alama na hukuma na Raiku: Paper, Ink da Geist.",
          footerLeft:"Dashbod na al'umma mai zaman kansa. Ba ya da alaƙa da Raiku.",
          chartAria:"Jadawalin layi na jimillar darajar da aka kulle ta $rkuSOL a dalar Amurka",
          statScore:"Jimillar makin masu riƙewa", statScoreSub:"Jimillar kwanakin ma'auni na duk masu riƙewa (1 $rkuSOL = maki 1 a rana), daga tarihin wadata a kan sarka. Yana ƙaruwa kai tsaye.", liveBadge:"Kai tsaye"
        },
        yo: {
          snapBadge:"Àwòrán dátà · 25 Nov 2026", footerSnap:"ÀWÒRÁN DÁTÀ · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ÌWÉ STAKING", langLabel:"Èdè",
          kicker:"Raiku · Liquid staking lórí Solana",
          heroTitle:"Gbogbo SOL tí a stake pẹ̀lú Raiku, ní gbangba fún gbogbo ènìyàn.",
          heroSub:"$rkuSOL ni token liquid staking ti Raiku. Ojúewé gbogbo ènìyàn yìí ń tọpinpin iye SOL tí a stake lẹ́yìn rẹ̀, iye tí pool náà ní, wallet mélòó ló dì í mú, àti bí àpapọ̀ náà ṣe yípadà láti ìgbà ìfilọ́lẹ̀ — gbogbo rẹ̀ láti orísun gbogbo ènìyàn tí a lè fìdí múlẹ̀.",
          statStaked:"Àpapọ̀ SOL tí a stake",
          heroFigSub:"A stake nípasẹ̀ pool validator ti Raiku, $rkuSOL sì dúró fún un — token tí ó ń bá a lọ ní rírí owó nígbà tí ó ṣì ní omi ní gbogbo DeFi Solana.",
          statTvl:"Àpapọ̀ iye tí a ti pa (TVL)", statTvlSub:"Iye pool staking ní dọ́là Amẹ́ríkà (DefiLlama).",
          statHolders:"Àpapọ̀ àwọn olùní", statHoldersSub:"Wallet tí ó dì $rkuSOL mú (Phantom).",
          statSupply:"Ìpèsè $rkuSOL", statSupplySub:"Token tí ó wà ní ìsànkálẹ̀ (Phantom).",
          statApy:"APY staking", statApySub:"Èrè gidi tí a rí ní epoch mẹ́wàá tí ó kọjá (Sanctum).",
          statRate:"Ìwọ̀n pàṣípààrọ̀", statRateSub:"SOL fún $rkuSOL 1, tí a mú jáde láti staking ÷ ìpèsè.",
          statPrice:"Iye $rkuSOL", statPriceSub:"Tí a mú jáde láti TVL ÷ ìpèsè (DefiLlama, Phantom).",
          chartTitle:"Ìlọsíwájú staking", chartTag:"TVL · USD · Ojoojúmọ́",
          chartIntro:"Àpapọ̀ iye tí a ti pa ti pool náà, ọjọ́ dé ọjọ́, láti ìgbà tí DefiLlama ti bẹ̀rẹ̀ sí í tọpinpin Raiku Staked SOL ní 19 Oṣù Kẹ̀sán 2026.",
          range30:"Ọjọ́ 30 tí ó kọjá", rangeAll:"Gbogbo àkókò", chg30Label:"Ìyípadà ọjọ́ 30", chg7Label:"Ìyípadà ọjọ́ 7",
          athNow:"Nísinsin", athOf:"nínú òkè jùlọ ti gbogbo àkókò", athHigh:"Òkè jùlọ ti gbogbo àkókò",
          pointsTitle:"Àwọn àmì àwọn olùní", pointsTag:"Farming · Ipò",
          pointsStatusTitle:"Kò sí ètò àmì tí ó jẹ́ tìjọba — síbẹ̀",
          pointsStatusBody:"Ní àwòrán dátà yìí, Raiku kò ní ètò àmì gbogbo ènìyàn fún àwọn olùní $rkuSOL, bẹ́ẹ̀ ni kò sí àpapọ̀ àmì tí a tẹ̀ jáde ní tìjọba níbikíbi. Ohun tí àwọn olùní ń rí gbà lónìí ni èrè: APY tí ó wà lókè, tí a ń san nípasẹ̀ ìwọ̀n pàṣípààrọ̀ $rkuSOL tí ó ń dìde. Bí Raiku bá kéde ètò àmì, yóò kọ́kọ́ hàn ní àwọn ikanni tìjọba ti Raiku — ṣọ́ra fún ẹ̀sùn àmì èyíkéyìí tí kò jẹ́ tìjọba.",
          trackerTitle:"Àkọsílẹ̀ àmì tìrẹ",
          trackerNote:"Ṣé o ń farm àmì ní àwọn pẹpẹ tí ó ń san án fún ìgbésẹ̀ $rkuSOL? Kọ àpapọ̀ rẹ síbí. Àwọn àkọsílẹ̀ wà níbẹ̀ nígbà tí ojúewé yìí bá ṣí nìkan — a kò fi nǹkan pamọ́, a kò sì rán nǹkan lọ síbikíbi.",
          platformLabel:"Pẹpẹ", pointsLabel:"Àwọn àmì", noteLabel:"Àkíyèsí (àṣàyàn)", addBtn:"Fi àkọsílẹ̀ kún",
          optOther:"Òmíràn", emptyLog:"Kò sí àkọsílẹ̀ síbẹ̀.", totalPoints:"Àpapọ̀ àmì tí a kọ sílẹ̀", deleteLabel:"Pa á rẹ́",
          aboutTitle:"Níbo ni èrè ti ń wá", aboutTag:"$rkuSOL · Owó wíwọlé",
          aboutIntro:"Token liquid staking lásán ń rí owó gbà láti èrè ìfihàn owó àti, ní òkè jùlọ, MEV. $rkuSOL fi orísun kẹta kún un lókè: owó wíwọlé láti ìfihàn ìṣọ̀kan blockspace ti Raiku.",
          earn1T:"Èrè staking",
          earn1B:"SOL tí a stake pẹ̀lú validator ti Raiku ń rí èrè ìfihàn owó ti nẹ́tíwọ́ọ̀kì Solana. Validator náà ń gba kamísọ́n 0% àti kamísọ́n MEV 0%, nítorí náà èrè ń dé ọ̀dọ̀ àwọn olùstake ní kíkún.",
          earn2T:"MEV",
          earn2B:"Iye tí ó pọ̀ jùlọ tí a lè yọ jáde (MEV) tí validator bá mú nígbà tí ó ń ṣe block ni a ń pín pẹ̀lú pool náà, tí ó ń gbé ìwọ̀n pàṣípààrọ̀ $rkuSOL sókè bí àkókò ṣe ń lọ.",
          earn3T:"Owó wíwọlé ìfihàn",
          earn3B:"Raiku ń ta blockspace tí a dájú nípasẹ̀ ìfihàn Ahead-of-Time (AOT) àti Just-in-Time (JIT) fún àwọn ilé-iṣẹ́ ìṣòwò tí ó nílò ìdánilójú wíwọlé sí block. Owó wíwọlé ìṣọ̀kan náà ń sàn padà sí àwọn olùní $rkuSOL — èyí ni àkọ́kọ́ fún LST Solana.",
          howTitle:"Stake ní ìgbésẹ̀ mẹ́ta", howTag:"stake.raiku.com",
          step1:"Ṣí stake.raiku.com kí o sì so wallet Solana bíi Phantom tàbí Solflare pọ̀.",
          step2:"Tẹ iye SOL tí o fẹ́ stake kí o sì fìdí rẹ̀ múlẹ̀. Ìwọ yóò gba $rkuSOL ní pàṣípààrọ̀, ní ìwọ̀n pàṣípààrọ̀ ọjọ́ náà.",
          step3:"Dì $rkuSOL mú láti rí èrè gbà, lò ó ní gbogbo DeFi Solana, tàbí yọ ó padà sí SOL nígbàkígbà láti ojúewé kan náà.",
          stakeBtn:"Stake ní stake.raiku.com", sourcesTitle:"Àwọn orísun",
          srcLlama:"TVL òní àti gbogbo ìtàn TVL ojoojúmọ́, pẹ̀lú òkè jùlọ ti gbogbo àkókò.",
          srcPhantom:"Iye àwọn olùní àti ìpèsè ìsànkálẹ̀ ti mint $rkuSOL.",
          srcSanctum:"APY gidi ti $rkuSOL ní epoch mẹ́wàá tí ó kọjá.",
          srcRaiku:"Ojúewé staking tìjọba ti Raiku — àpapọ̀ SOL tí a stake àti ìwọ̀n pàṣípààrọ̀ láàyè.",
          srcCompass:"Àkọsílẹ̀ validator: kamísọ́n, àkókò ìṣiṣẹ́ àti iṣẹ́.",
          srcBrandName:"Àmì ìdánimọ̀",
          srcBrand:"Àwọn àwọ̀ àti ìrísí lẹ́tà ojúewé yìí tẹ̀lé kit àmì ìdánimọ̀ tìjọba ti Raiku: Paper, Ink àti Geist.",
          footerLeft:"Dashboard àwùjọ òmìnira. Kò ní ìbátan pẹ̀lú Raiku.",
          chartAria:"Àwòrán ìlà ti àpapọ̀ iye tí a ti pa ti $rkuSOL ní dọ́là Amẹ́ríkà",
          statScore:"Àpapọ̀ àmì àwọn olùní", statScoreSub:"Àpapọ̀ ọjọ́-ìwọ̀n gbogbo àwọn olùní (1 $rkuSOL = àmì 1 ní ọjọ́ kan), láti ìtàn ìpèsè on-chain. Ó ń pọ̀ sí i ní ìgbà gidi.", liveBadge:"Ìgbà gidi"
        },
        am: {
          snapBadge:"ቅጽበታዊ መረጃ · 25 ኖቬምበር 2026", footerSnap:"ቅጽበታዊ መረጃ · 25 ኖቬምበር 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · የስቴኪንግ መዝገብ", langLabel:"ቋንቋ",
          kicker:"Raiku · በSolana ላይ liquid staking",
          heroTitle:"በRaiku የተስቴክ የተደረገ እያንዳንዱ SOL፣ በግልጽ ለሁሉም።",
          heroSub:"$rkuSOL የRaiku liquid staking ቶከን ነው። ይህ የሕዝብ ገጽ ከኋላው ስንት SOL እንደተስቴክ፣ ፑሉ ምን ያህል እንደሚያወጣ፣ ስንት ዋሌቶች እንደያዙት እና ጠቅላላው ከተጀመረ ጀምሮ እንዴት እንደተቀየረ ይከታተላል — ሁሉም ከሕዝብ፣ ሊረጋገጡ ከሚችሉ ምንጮች።",
          statStaked:"ጠቅላላ የተስቴክ SOL",
          heroFigSub:"በRaiku validator ፑል በኩል ተስቴክ ተደርጎ በ$rkuSOL የሚወከል — በSolana DeFi ሁሉ ፈሳሽ ሆኖ እያለ ገቢ ማግኘቱን የሚቀጥል ቶከን።",
          statTvl:"ጠቅላላ የተቆለፈ እሴት (TVL)", statTvlSub:"የስቴኪንግ ፑሉ የአሜሪካ ዶላር እሴት (DefiLlama)።",
          statHolders:"ጠቅላላ ያዢዎች", statHoldersSub:"$rkuSOL የያዙ ዋሌቶች (Phantom)።",
          statSupply:"የ$rkuSOL አቅርቦት", statSupplySub:"በስርጭት ላይ ያሉ ቶከኖች (Phantom)።",
          statApy:"የStaking APY", statApySub:"ባለፉት 10 ኤፖኮች የተገኘ ትርፍ (Sanctum)።",
          statRate:"የምንዛሪ ተመን", statRateSub:"SOL ለ1 $rkuSOL፣ ከስቴክ ÷ አቅርቦት የተገኘ።",
          statPrice:"የ$rkuSOL ዋጋ", statPriceSub:"ከTVL ÷ አቅርቦት የተገኘ (DefiLlama, Phantom)።",
          chartTitle:"የስቴኪንግ እድገት", chartTag:"TVL · USD · በየቀኑ",
          chartIntro:"የፑሉ ጠቅላላ የተቆለፈ እሴት፣ ቀን በቀን፣ DefiLlama Raiku Staked SOLን መከታተል ከጀመረበት ከ19 ሴፕቴምበር 2026 ጀምሮ።",
          range30:"ያለፉት 30 ቀናት", rangeAll:"ሁሉም ጊዜ", chg30Label:"የ30 ቀን ለውጥ", chg7Label:"የ7 ቀን ለውጥ",
          athNow:"አሁን", athOf:"ከምን ጊዜም ከፍተኛው", athHigh:"የምን ጊዜም ከፍተኛ",
          pointsTitle:"የያዢዎች ነጥቦች", pointsTag:"Farming · ሁኔታ",
          pointsStatusTitle:"ኦፊሴላዊ የነጥብ ፕሮግራም የለም — ገና",
          pointsStatusBody:"እስከዚህ ቅጽበታዊ መረጃ ድረስ፣ Raiku ለ$rkuSOL ያዢዎች ምንም የሕዝብ የነጥብ ፕሮግራም አያካሂድም፣ እና ምንም የነጥብ ጠቅላላ በይፋ የትም አልታተመም። ያዢዎች ዛሬ የሚያገኙት ትርፍ ነው፦ ከላይ ያለው APY፣ በሚጨምረው የ$rkuSOL ምንዛሪ ተመን በኩል የሚከፈል። Raiku የነጥብ ፕሮግራም ካወጀ፣ መጀመሪያ በኦፊሴላዊ ቻናሎቹ ላይ ይታያል — ማንኛውንም ኦፊሴላዊ ያልሆነ የነጥብ አባባል በጥንቃቄ ይመልከቱ።",
          trackerTitle:"የራስዎ የነጥብ መዝገብ",
          trackerNote:"ለ$rkuSOL እንቅስቃሴ ሽልማት በሚሰጡ መድረኮች ላይ ነጥብ እየሰበሰቡ ነው? ጠቅላላዎን እዚህ ይከታተሉ። ግቤቶች የሚኖሩት ይህ ገጽ ክፍት እስከሆነ ድረስ ብቻ ነው — ምንም አይቀመጥም ወይም የትም አይላክም።",
          platformLabel:"መድረክ", pointsLabel:"ነጥቦች", noteLabel:"ማስታወሻ (አማራጭ)", addBtn:"ግቤት ጨምር",
          optOther:"ሌላ", emptyLog:"ገና ምንም ግቤት የለም።", totalPoints:"ጠቅላላ የተመዘገቡ ነጥቦች", deleteLabel:"ሰርዝ",
          aboutTitle:"ትርፉ ከየት ይመጣል", aboutTag:"$rkuSOL · ገቢ",
          aboutIntro:"መደበኛ liquid staking ቶከን ከዋጋ ግሽበት ሽልማቶች እና፣ ቢበዛ፣ ከMEV ያገኛል። $rkuSOL ሦስተኛ ምንጭ ከላይ ይጨምራል፦ የRaiku የብሎክ ቦታ ማስተባበሪያ ጨረታዎች ገቢ።",
          earn1T:"የStaking ሽልማቶች",
          earn1B:"በRaiku validator የተስቴክ SOL የSolana ኔትወርክ የዋጋ ግሽበት ሽልማቶችን ያገኛል። Validatorው 0% ኮሚሽን እና 0% MEV ኮሚሽን ይከፍላል፣ ስለዚህ ሽልማቶች ሙሉ ለሙሉ ወደ ስቴከሮች ያልፋሉ።",
          earn2T:"MEV",
          earn2B:"Validatorው ብሎኮችን ሲያመርት የሚይዘው ከፍተኛ ሊወጣ የሚችል እሴት (MEV) ከፑሉ ጋር ይጋራል፣ የ$rkuSOL ምንዛሪ ተመንን በጊዜ ሂደት ያሳድጋል።",
          earn3T:"የጨረታ ገቢ",
          earn3B:"Raiku የተረጋገጠ የብሎክ ቦታን በAhead-of-Time (AOT) እና Just-in-Time (JIT) ጨረታዎች በኩል መካተት ለሚያስፈልጋቸው የንግድ ድርጅቶች ይሸጣል። ያ የማስተባበሪያ ገቢ ወደ $rkuSOL ያዢዎች ይመለሳል — ለSolana LST የመጀመሪያው።",
          howTitle:"በሦስት ደረጃዎች ስቴክ ያድርጉ", howTag:"stake.raiku.com",
          step1:"stake.raiku.comን ይክፈቱ እና እንደ Phantom ወይም Solflare ያለ የSolana ዋሌት ያገናኙ።",
          step2:"የሚስቴክ የሚያደርጉትን የSOL መጠን ያስገቡ እና ያረጋግጡ። በምላሹ፣ በዚያ ቀን ምንዛሪ ተመን $rkuSOL ይቀበላሉ።",
          step3:"ለመግኘት $rkuSOLን ይያዙ፣ በSolana DeFi ሁሉ ይጠቀሙበት፣ ወይም በማንኛውም ጊዜ ከተመሳሳዩ ገጽ ወደ SOL ይመልሱ።",
          stakeBtn:"በstake.raiku.com ስቴክ ያድርጉ", sourcesTitle:"ምንጮች",
          srcLlama:"የዛሬው TVL እና ሙሉ የየቀኑ TVL ታሪክ፣ የምን ጊዜም ከፍተኛውን ጨምሮ።",
          srcPhantom:"የ$rkuSOL ሚንት የያዢዎች ቁጥር እና የሚዘዋወር አቅርቦት።",
          srcSanctum:"የ$rkuSOL ባለፉት 10 ኤፖኮች የተገኘ APY።",
          srcRaiku:"የRaiku ኦፊሴላዊ የስቴኪንግ ገጽ — ጠቅላላ የተስቴክ SOL እና የቀጥታ ምንዛሪ ተመን።",
          srcCompass:"የValidator መገለጫ፦ ኮሚሽን፣ የሚሰራበት ጊዜ እና አፈጻጸም።",
          srcBrandName:"ብራንድ",
          srcBrand:"የዚህ ገጽ ቀለሞች እና ፊደላት የRaikuን ኦፊሴላዊ የብራንድ ኪት ይከተላሉ፦ Paper፣ Ink እና Geist።",
          footerLeft:"ገለልተኛ የማህበረሰብ ዳሽቦርድ። ከRaiku ጋር አልተያያዘም።",
          chartAria:"የ$rkuSOL ጠቅላላ የተቆለፈ እሴት በአሜሪካ ዶላር የመስመር ቻርት",
          statScore:"ጠቅላላ የያዢዎች ነጥብ", statScoreSub:"የሁሉም ያዢዎች የቀሪ-ቀናት ድምር (1 $rkuSOL = በቀን 1 ነጥብ)፣ ከሰንሰለት አቅርቦት ታሪክ። በቀጥታ ይጨምራል።", liveBadge:"በቀጥታ"
        },
        zu: {
          snapBadge:"Isithombe sedatha · 25 Nov 2026", footerSnap:"ISITHOMBE SEDATHA · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · INCWADI YE-STAKING", langLabel:"Ulimi",
          kicker:"Raiku · I-liquid staking ku-Solana",
          heroTitle:"Yonke i-SOL e-stake nge-Raiku, isobala kuwo wonke umuntu.",
          heroSub:"I-$rkuSOL iyithokheni ye-liquid staking ye-Raiku. Leli khasi lomphakathi lilandelela ukuthi ingakanani i-SOL e-stake ngemuva kwayo, ukuthi i-pool ibiza malini, mangaki ama-wallet ayiphethe, nokuthi isamba sishintshe kanjani kusukela kwethulwa — konke kuvela emithonjeni yomphakathi engaqinisekiswa.",
          statStaked:"Isamba se-SOL e-stake",
          heroFigSub:"I-stake nge-pool ye-validator ye-Raiku futhi imelwe yi-$rkuSOL — ithokheni eqhubeka nokuthola imali ngenkathi ihlala i-liquid kuyo yonke i-DeFi ye-Solana.",
          statTvl:"Isamba senani elikhiyiwe (TVL)", statTvlSub:"Inani le-pool ye-staking ngamadola ase-US (DefiLlama).",
          statHolders:"Isamba sabanikazi", statHoldersSub:"Ama-wallet aphethe i-$rkuSOL (Phantom).",
          statSupply:"Ukunikezwa kwe-$rkuSOL", statSupplySub:"Amathokheni asakazwayo (Phantom).",
          statApy:"I-APY ye-staking", statApySub:"Inzuzo efinyelelwe kuma-epoch ayi-10 adlule (Sanctum).",
          statRate:"Isilinganiso sokushintshana", statRateSub:"I-SOL nge-$rkuSOL eyi-1, ethathwe ku-stake ÷ ukunikezwa.",
          statPrice:"Intengo ye-$rkuSOL", statPriceSub:"Ethathwe ku-TVL ÷ ukunikezwa (DefiLlama, Phantom).",
          chartTitle:"Inqubekelaphambili ye-staking", chartTag:"TVL · USD · Nsuku zonke",
          chartIntro:"Isamba senani elikhiyiwe le-pool, usuku nosuku, kusukela i-DefiLlama yaqala ukulandelela i-Raiku Staked SOL ngomhlaka-19 Septhemba 2026.",
          range30:"Izinsuku eziyi-30 ezedlule", rangeAll:"Sonke isikhathi", chg30Label:"Ushintsho lwezinsuku eziyi-30", chg7Label:"Ushintsho lwezinsuku eziyi-7",
          athNow:"Manje", athOf:"kwenani eliphakeme kunawo wonke", athHigh:"Inani eliphakeme kunawo wonke",
          pointsTitle:"Amaphuzu abanikazi", pointsTag:"Farming · Isimo",
          pointsStatusTitle:"Ayikho uhlelo lwamaphuzu olusemthethweni — okwamanje",
          pointsStatusBody:"Kulesi sithombe sedatha, i-Raiku ayinalo uhlelo lwamaphuzu lomphakathi lwabanikazi be-$rkuSOL, futhi asikho isamba samaphuzu esishicilelwe ngokusemthethweni ndawo. Lokho abanikazi abakutholayo namuhla inzuzo: i-APY engenhla, ekhokhwa ngesilinganiso sokushintshana se-$rkuSOL esikhulayo. Uma i-Raiku imemezela uhlelo lwamaphuzu, luzovela kuqala eziteshini zayo ezisemthethweni — qaphela noma yisiphi isimangalo samaphuzu esingekho emthethweni.",
          trackerTitle:"Ilogi yakho yamaphuzu",
          trackerNote:"Ufarming amaphuzu ezinkundleni eziklomelisa umsebenzi we-$rkuSOL? Gcina isamba sakho lapha. Okufakiwe kuhlala kuphela ngenkathi leli khasi livuliwe — akukho okugcinwayo noma okuthunyelwa ndawo.",
          platformLabel:"Inkundla", pointsLabel:"Amaphuzu", noteLabel:"Inothi (okuzikhethela)", addBtn:"Engeza okufakiwe",
          optOther:"Okunye", emptyLog:"Akukho okufakiwe okwamanje.", totalPoints:"Isamba samaphuzu aqoshiwe", deleteLabel:"Susa",
          aboutTitle:"Inzuzo ivelaphi", aboutTag:"$rkuSOL · Imali engenayo",
          aboutIntro:"Ithokheni ye-liquid staking evamile ithola imali emiklomelweni yokwehla kwamandla emali futhi, kakhulu, ku-MEV. I-$rkuSOL ingeza umthombo wesithathu ngaphezulu: imali engenayo yendali yokuxhumanisa i-blockspace ye-Raiku.",
          earn1T:"Imiklomelo ye-staking",
          earn1B:"I-SOL e-stake ne-validator ye-Raiku ithola imiklomelo yokwehla kwamandla yenethiwekhi ye-Solana. I-validator ikhokhisa ikhomishini engu-0% nekhomishini ye-MEV engu-0%, ngakho imiklomelo idlulela kubanikazi be-stake ngokugcwele.",
          earn2T:"MEV",
          earn2B:"Inani eliphezulu elikhishwayo (MEV) elibanjwa yi-validator ngenkathi ikhiqiza amabhulokhi kwabelwana ngalo ne-pool, kuphakamisa isilinganiso sokushintshana se-$rkuSOL ngokuhamba kwesikhathi.",
          earn3T:"Imali engenayo yendali",
          earn3B:"I-Raiku ithengisa i-blockspace eqinisekisiwe ngendali ye-Ahead-of-Time (AOT) ne-Just-in-Time (JIT) ezinkampanini zokuhweba ezidinga ukufakwa okuqinisekisiwe. Leyo mali yokuxhumanisa igeleza ibuyele kubanikazi be-$rkuSOL — okokuqala ku-LST ye-Solana.",
          howTitle:"Stake ngezinyathelo ezintathu", howTag:"stake.raiku.com",
          step1:"Vula i-stake.raiku.com bese uxhuma i-wallet ye-Solana efana ne-Phantom noma i-Solflare.",
          step2:"Faka inani le-SOL ofuna uku-stake bese uqinisekisa. Uthola i-$rkuSOL ngokubuyisela, ngesilinganiso sokushintshana sosuku.",
          step3:"Bamba i-$rkuSOL ukuze uthole inzuzo, uyisebenzise kuyo yonke i-DeFi ye-Solana, noma uyikhiphe ibuyele ku-SOL noma kunini kusuka ekhasini elifanayo.",
          stakeBtn:"Stake ku-stake.raiku.com", sourcesTitle:"Imithombo",
          srcLlama:"I-TVL yanamuhla nomlando ogcwele we-TVL yansuku zonke, kufaka phakathi inani eliphakeme kunawo wonke.",
          srcPhantom:"Inani labanikazi nokunikezwa okusakazwayo kwe-mint ye-$rkuSOL.",
          srcSanctum:"I-APY efinyelelwe ye-$rkuSOL kuma-epoch ayi-10 adlule.",
          srcRaiku:"Ikhasi le-staking elisemthethweni le-Raiku — isamba se-SOL e-stake nesilinganiso sokushintshana esibukhoma.",
          srcCompass:"Iphrofayela ye-validator: ikhomishini, isikhathi sokusebenza nokusebenza.",
          srcBrandName:"Uphawu",
          srcBrand:"Imibala nohlobo lwezinhlamvu zaleli khasi kulandela ikhithi yophawu esemthethweni ye-Raiku: Paper, Ink ne-Geist.",
          footerLeft:"Ideshibhodi yomphakathi ezimele. Ayihlangene ne-Raiku.",
          chartAria:"Ishadi lomugqa lesamba senani elikhiyiwe le-$rkuSOL ngamadola ase-US",
          statScore:"Isamba samaphuzu abanikazi", statScoreSub:"Isamba sezinsuku zebhalansi zabo bonke abanikazi (1 $rkuSOL = iphuzu eli-1 ngosuku), kusuka emlandweni wokunikezwa ku-chain. Ikhula bukhoma.", liveBadge:"Bukhoma"
        },
        es: {
          snapBadge:"Instantánea · 25 nov 2026",
          footerSnap:"INSTANTÁNEA · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTRO DE STAKING",
          langLabel:"Idioma",
          kicker:"Raiku · Liquid staking en Solana",
          heroTitle:"Todo el SOL en staking con Raiku, a la vista.",
          heroSub:"$rkuSOL es el token de liquid staking de Raiku. Esta página pública sigue cuánto SOL hay en staking detrás de él, cuánto vale el pool, cuántas billeteras lo tienen y cómo ha evolucionado el total desde el lanzamiento, todo desde fuentes públicas y verificables.",
          statStaked:"Total de SOL en staking",
          heroFigSub:"En staking a través del pool de validadores de Raiku y representado por $rkuSOL, un token que sigue generando rendimiento mientras permanece líquido en todo Solana DeFi.",
          statTvl:"Valor total bloqueado",
          statTvlSub:"Valor en dólares del pool de staking (DefiLlama).",
          statHolders:"Total de holders",
          statHoldersSub:"Billeteras que tienen $rkuSOL (Phantom).",
          statSupply:"Suministro de $rkuSOL",
          statSupplySub:"Tokens en circulación (Phantom).",
          statApy:"APY de staking",
          statApySub:"Rendimiento realizado en las últimas 10 épocas (Sanctum).",
          statRate:"Tipo de cambio",
          statRateSub:"SOL por 1 $rkuSOL, implícito en stake ÷ suministro.",
          statPrice:"Precio de $rkuSOL",
          statPriceSub:"Implícito en TVL ÷ suministro (DefiLlama, Phantom).",
          chartTitle:"Progreso del staking",
          chartTag:"TVL · USD · Diario",
          chartIntro:"El valor total bloqueado del pool, día a día, desde que DefiLlama empezó a seguir Raiku Staked SOL el 19 de septiembre de 2026.",
          range30:"Últimos 30 días",
          rangeAll:"Todo el tiempo",
          chg30Label:"Cambio en 30 días",
          chg7Label:"Cambio en 7 días",
          athNow:"Ahora",
          athOf:"del máximo histórico",
          athHigh:"Máximo histórico",
          pointsTitle:"Puntos de holders",
          pointsTag:"Farming · Estado",
          pointsStatusTitle:"Sin programa oficial de puntos, todavía",
          pointsStatusBody:"En esta instantánea, Raiku no tiene ningún programa público de puntos para holders de $rkuSOL, y ningún total de puntos se publica en canales oficiales. Lo que los holders ganan hoy es rendimiento: el APY de arriba, pagado mediante un tipo de cambio de $rkuSOL creciente. Si Raiku anuncia un programa de puntos, aparecerá primero en sus canales oficiales; trata con cautela cualquier afirmación de puntos no oficial.",
          trackerTitle:"Tu propio registro de puntos",
          trackerNote:"¿Farmeas puntos en plataformas que recompensan la actividad con $rkuSOL? Lleva la cuenta aquí. Las entradas viven solo mientras esta página está abierta: nada se guarda ni se envía a ningún sitio.",
          platformLabel:"Plataforma",
          pointsLabel:"Puntos",
          noteLabel:"Nota (opcional)",
          addBtn:"Añadir entrada",
          optOther:"Otro",
          emptyLog:"Aún no hay entradas.",
          totalPoints:"Total de puntos registrados",
          deleteLabel:"Eliminar",
          aboutTitle:"De dónde viene el rendimiento",
          aboutTag:"$rkuSOL · Ingresos",
          aboutIntro:"Un token de liquid staking convencional gana de las recompensas por inflación y, como mucho, del MEV. $rkuSOL suma una tercera fuente: los ingresos de las subastas de coordinación de espacio de bloque de Raiku.",
          earn1T:"Recompensas de staking",
          earn1B:"El SOL en staking con el validador de Raiku gana las recompensas por inflación de la red Solana. El validador cobra 0 % de comisión y 0 % de comisión MEV, así que las recompensas llegan íntegras a los stakers.",
          earn2T:"MEV",
          earn2B:"El valor máximo extraíble que el validador captura al producir bloques se comparte con el pool, elevando el tipo de cambio de $rkuSOL con el tiempo.",
          earn3T:"Ingresos por subastas",
          earn3B:"Raiku vende espacio de bloque garantizado mediante subastas Ahead-of-Time (AOT) y Just-in-Time (JIT) a firmas de trading que necesitan inclusión segura. Esos ingresos de coordinación vuelven a los holders de $rkuSOL, algo inédito en un LST de Solana.",
          howTitle:"Haz staking en tres pasos",
          howTag:"stake.raiku.com",
          step1:"Abre stake.raiku.com y conecta una billetera de Solana como Phantom o Solflare.",
          step2:"Introduce la cantidad de SOL y confirma. Recibes $rkuSOL a cambio, al tipo de cambio del día.",
          step3:"Mantén $rkuSOL para ganar, úsalo en todo Solana DeFi o retíralo a SOL en cualquier momento desde la misma página.",
          stakeBtn:"Hacer staking en stake.raiku.com",
          sourcesTitle:"Fuentes",
          srcLlama:"El TVL de hoy y todo el historial diario de TVL, incluido el máximo histórico.",
          srcPhantom:"Número de holders y suministro circulante del mint de $rkuSOL.",
          srcSanctum:"APY realizado de $rkuSOL en las últimas 10 épocas.",
          srcRaiku:"La página oficial de staking de Raiku: total de SOL en staking y tipo de cambio en vivo.",
          srcCompass:"Perfil del validador: comisión, actividad y rendimiento.",
          srcBrandName:"Marca",
          srcBrand:"Los colores y la tipografía de esta página siguen el kit de marca oficial de Raiku: Paper, Ink y Geist.",
          footerLeft:"Un panel comunitario independiente. Sin afiliación con Raiku.",
          chartAria:"Gráfico de líneas del valor total bloqueado de $rkuSOL en dólares estadounidenses",
          statScore:"Puntuación total de holders",
          statScoreSub:"Los días-saldo de todos los holders combinados (1 $rkuSOL = 1 punto por día), desde el historial de suministro on-chain. Crece en vivo.",
          liveBadge:"En vivo"
        },
        ar: {
          snapBadge:"لقطة · 25 نوفمبر 2026",
          footerSnap:"لقطة · 25 نوفمبر 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · سجل الستيكينغ",
          langLabel:"اللغة",
          kicker:"Raiku · ستيكينغ سائل على Solana",
          heroTitle:"كل SOL المُخزَّن مع Raiku، على مرأى الجميع.",
          heroSub:"$rkuSOL هو رمز الستيكينغ السائل من Raiku. تتبّع هذه الصفحة العامة مقدار SOL المُخزَّن خلفه، وقيمة المجمع، وعدد المحافظ التي تحمله، وكيف تحرك الإجمالي منذ الإطلاق — كل ذلك من مصادر عامة قابلة للتحقق.",
          statStaked:"إجمالي SOL المُخزَّن",
          heroFigSub:"مُخزَّن عبر مجمع مدققي Raiku وممثَّل بـ $rkuSOL — رمز يستمر في تحقيق العائد بينما يبقى سائلاً عبر Solana DeFi.",
          statTvl:"القيمة الإجمالية المقفلة",
          statTvlSub:"قيمة مجمع الستيكينغ بالدولار الأمريكي (DefiLlama).",
          statHolders:"إجمالي الحاملين",
          statHoldersSub:"المحافظ التي تحمل $rkuSOL (Phantom).",
          statSupply:"عرض $rkuSOL",
          statSupplySub:"الرموز المتداولة (Phantom).",
          statApy:"عائد الستيكينغ APY",
          statApySub:"العائد المحقق خلال آخر 10 حقب (Sanctum).",
          statRate:"سعر الصرف",
          statRateSub:"SOL مقابل 1 $rkuSOL، ضمني من الستيك ÷ العرض.",
          statPrice:"سعر $rkuSOL",
          statPriceSub:"ضمني من TVL ÷ العرض (DefiLlama, Phantom).",
          chartTitle:"تقدم الستيكينغ",
          chartTag:"TVL · USD · يومي",
          chartIntro:"القيمة الإجمالية المقفلة للمجمع، يوماً بعد يوم، منذ بدأت DefiLlama تتبع Raiku Staked SOL في 19 سبتمبر 2026.",
          range30:"آخر 30 يوماً",
          rangeAll:"كل الوقت",
          chg30Label:"تغير 30 يوماً",
          chg7Label:"تغير 7 أيام",
          athNow:"الآن",
          athOf:"من أعلى مستوى تاريخي",
          athHigh:"أعلى مستوى تاريخي",
          pointsTitle:"نقاط الحاملين",
          pointsTag:"فارمينغ · الحالة",
          pointsStatusTitle:"لا يوجد برنامج نقاط رسمي — بعد",
          pointsStatusBody:"حتى هذه اللقطة، لا تدير Raiku أي برنامج نقاط عام لحاملي $rkuSOL، ولا يُنشر أي إجمالي نقاط في أي مكان رسمي. ما يكسبه الحاملون اليوم هو العائد: APY أعلاه، المدفوع عبر سعر صرف $rkuSOL متصاعد. إذا أعلنت Raiku عن برنامج نقاط، فسيظهر أولاً على قنواتها الرسمية — تعامل بحذر مع أي ادعاء نقاط غير رسمي.",
          trackerTitle:"سجل نقاطك الخاص",
          trackerNote:"تجمع النقاط على منصات تكافئ نشاط $rkuSOL؟ احتفظ بسجل جارٍ هنا. تعيش الإدخالات فقط أثناء فتح هذه الصفحة — لا يُحفظ شيء ولا يُرسل إلى أي مكان.",
          platformLabel:"المنصة",
          pointsLabel:"النقاط",
          noteLabel:"ملاحظة (اختياري)",
          addBtn:"إضافة إدخال",
          optOther:"أخرى",
          emptyLog:"لا إدخالات بعد.",
          totalPoints:"إجمالي النقاط المسجلة",
          deleteLabel:"حذف",
          aboutTitle:"من أين يأتي العائد",
          aboutTag:"$rkuSOL · الأرباح",
          aboutIntro:"يكسب رمز الستيكينغ السائل التقليدي من مكافآت التضخم وفي أفضل الأحوال من MEV. يضيف $rkuSOL مصدراً ثالثاً: إيرادات مزادات تنسيق مساحة الكتل في Raiku.",
          earn1T:"مكافآت الستيكينغ",
          earn1B:"يكسب SOL المُخزَّن مع مدقق Raiku مكافآت تضخم شبكة Solana. يفرض المدقق عمولة 0٪ وعمولة MEV بنسبة 0٪، لذا تمر المكافآت إلى المُخزِّنين بالكامل.",
          earn2T:"MEV",
          earn2B:"تُشارَك القيمة القابلة للاستخراج القصوى التي يلتقطها المدقق أثناء إنتاج الكتل مع المجمع، مما يرفع سعر صرف $rkuSOL بمرور الوقت.",
          earn3T:"إيرادات المزادات",
          earn3B:"تبيع Raiku مساحة كتل مضمونة عبر مزادات Ahead-of-Time (AOT) وJust-in-Time (JIT) لشركات التداول التي تحتاج إدراجاً مؤكداً. تعود إيرادات التنسيق تلك إلى حاملي $rkuSOL — وهي سابقة أولى لرمز LST على Solana.",
          howTitle:"قم بالستيكينغ في ثلاث خطوات",
          howTag:"stake.raiku.com",
          step1:"افتح stake.raiku.com واربط محفظة Solana مثل Phantom أو Solflare.",
          step2:"أدخل كمية SOL المراد تخزينها وأكّد. تتلقى $rkuSOL في المقابل، بسعر صرف اليوم.",
          step3:"احتفظ بـ $rkuSOL للكسب، أو استخدمه عبر Solana DeFi، أو اسحبه إلى SOL في أي وقت من الصفحة نفسها.",
          stakeBtn:"قم بالستيكينغ على stake.raiku.com",
          sourcesTitle:"المصادر",
          srcLlama:"TVL اليوم وتاريخ TVL اليومي الكامل، بما فيه أعلى مستوى تاريخي.",
          srcPhantom:"عدد الحاملين والعرض المتداول لسكّ $rkuSOL.",
          srcSanctum:"APY المحقق لـ $rkuSOL خلال آخر 10 حقب.",
          srcRaiku:"صفحة الستيكينغ الرسمية لـ Raiku — إجمالي SOL المُخزَّن وسعر الصرف المباشر.",
          srcCompass:"ملف المدقق: العمولة ووقت التشغيل والأداء.",
          srcBrandName:"العلامة",
          srcBrand:"تتبع ألوان هذه الصفحة وخطوطها مجموعة العلامة الرسمية لـ Raiku: Paper وInk وGeist.",
          footerLeft:"لوحة مجتمع مستقلة. غير تابعة لـ Raiku.",
          chartAria:"رسم بياني خطي للقيمة الإجمالية المقفلة لـ $rkuSOL بالدولار الأمريكي",
          statScore:"إجمالي نقاط الحاملين",
          statScoreSub:"أيام-أرصدة جميع الحاملين مجمّعة (1 $rkuSOL = نقطة واحدة في اليوم)، من تاريخ العرض على السلسلة. ينمو مباشرة.",
          liveBadge:"مباشر"
        },
        fr: {
          snapBadge:"Instantané · 25 nov. 2026",
          footerSnap:"INSTANTANÉ · 25 NOV. 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTRE DE STAKING",
          langLabel:"Langue",
          kicker:"Raiku · Liquid staking sur Solana",
          heroTitle:"Tout le SOL en staking avec Raiku, au grand jour.",
          heroSub:"$rkuSOL est le jeton de liquid staking de Raiku. Cette page publique suit la quantité de SOL en staking derrière lui, la valeur du pool, le nombre de portefeuilles qui le détiennent et l'évolution du total depuis le lancement — le tout depuis des sources publiques et vérifiables.",
          statStaked:"Total de SOL en staking",
          heroFigSub:"En staking via le pool de validateurs de Raiku et représenté par $rkuSOL — un jeton qui continue de rapporter tout en restant liquide dans tout Solana DeFi.",
          statTvl:"Valeur totale verrouillée",
          statTvlSub:"Valeur en dollars du pool de staking (DefiLlama).",
          statHolders:"Total de détenteurs",
          statHoldersSub:"Portefeuilles détenant du $rkuSOL (Phantom).",
          statSupply:"Offre de $rkuSOL",
          statSupplySub:"Jetons en circulation (Phantom).",
          statApy:"APY de staking",
          statApySub:"Rendement réalisé sur les 10 dernières époques (Sanctum).",
          statRate:"Taux de change",
          statRateSub:"SOL pour 1 $rkuSOL, implicite par stake ÷ offre.",
          statPrice:"Prix du $rkuSOL",
          statPriceSub:"Implicite par TVL ÷ offre (DefiLlama, Phantom).",
          chartTitle:"Progression du staking",
          chartTag:"TVL · USD · Quotidien",
          chartIntro:"La valeur totale verrouillée du pool, jour après jour, depuis que DefiLlama suit Raiku Staked SOL le 19 septembre 2026.",
          range30:"30 derniers jours",
          rangeAll:"Depuis le début",
          chg30Label:"Variation sur 30 jours",
          chg7Label:"Variation sur 7 jours",
          athNow:"Maintenant",
          athOf:"du plus haut historique",
          athHigh:"Plus haut historique",
          pointsTitle:"Points des détenteurs",
          pointsTag:"Farming · Statut",
          pointsStatusTitle:"Aucun programme de points officiel — pour l'instant",
          pointsStatusBody:"À cet instantané, Raiku n'a aucun programme public de points pour les détenteurs de $rkuSOL, et aucun total de points n'est publié officiellement. Ce que les détenteurs gagnent aujourd'hui, c'est le rendement : l'APY ci-dessus, payé via un taux de change $rkuSOL croissant. Si Raiku annonce un programme de points, il apparaîtra d'abord sur ses canaux officiels — méfiez-vous de toute affirmation de points non officielle.",
          trackerTitle:"Votre propre journal de points",
          trackerNote:"Vous farmez des points sur des plateformes qui récompensent l'activité $rkuSOL ? Tenez le compte ici. Les entrées ne vivent que tant que cette page est ouverte — rien n'est enregistré ni envoyé nulle part.",
          platformLabel:"Plateforme",
          pointsLabel:"Points",
          noteLabel:"Note (optionnel)",
          addBtn:"Ajouter une entrée",
          optOther:"Autre",
          emptyLog:"Aucune entrée pour l'instant.",
          totalPoints:"Total des points enregistrés",
          deleteLabel:"Supprimer",
          aboutTitle:"D'où vient le rendement",
          aboutTag:"$rkuSOL · Revenus",
          aboutIntro:"Un jeton de liquid staking classique gagne des récompenses d'inflation et, au mieux, du MEV. $rkuSOL ajoute une troisième source : les revenus des enchères de coordination d'espace de bloc de Raiku.",
          earn1T:"Récompenses de staking",
          earn1B:"Le SOL en staking avec le validateur Raiku gagne les récompenses d'inflation du réseau Solana. Le validateur facture 0 % de commission et 0 % de commission MEV, les récompenses reviennent donc intégralement aux stakers.",
          earn2T:"MEV",
          earn2B:"La valeur maximale extractible captée par le validateur lors de la production de blocs est partagée avec le pool, ce qui fait monter le taux de change du $rkuSOL au fil du temps.",
          earn3T:"Revenus des enchères",
          earn3B:"Raiku vend de l'espace de bloc garanti via des enchères Ahead-of-Time (AOT) et Just-in-Time (JIT) aux firmes de trading qui ont besoin d'une inclusion certaine. Ces revenus de coordination reviennent aux détenteurs de $rkuSOL — une première pour un LST Solana.",
          howTitle:"Stakez en trois étapes",
          howTag:"stake.raiku.com",
          step1:"Ouvrez stake.raiku.com et connectez un portefeuille Solana comme Phantom ou Solflare.",
          step2:"Saisissez le montant de SOL à staker et confirmez. Vous recevez du $rkuSOL en échange, au taux du jour.",
          step3:"Gardez vos $rkuSOL pour gagner, utilisez-les dans tout Solana DeFi, ou retirez-les en SOL à tout moment depuis la même page.",
          stakeBtn:"Staker sur stake.raiku.com",
          sourcesTitle:"Sources",
          srcLlama:"Le TVL du jour et tout l'historique quotidien du TVL, y compris le plus haut historique.",
          srcPhantom:"Nombre de détenteurs et offre en circulation du mint $rkuSOL.",
          srcSanctum:"APY réalisé du $rkuSOL sur les 10 dernières époques.",
          srcRaiku:"La page de staking officielle de Raiku — total de SOL en staking et taux de change en direct.",
          srcCompass:"Profil du validateur : commission, disponibilité et performance.",
          srcBrandName:"Marque",
          srcBrand:"Les couleurs et la typographie de cette page suivent le kit de marque officiel de Raiku : Paper, Ink et Geist.",
          footerLeft:"Un tableau de bord communautaire indépendant. Non affilié à Raiku.",
          chartAria:"Graphique linéaire de la valeur totale verrouillée du $rkuSOL en dollars américains",
          statScore:"Score total des détenteurs",
          statScoreSub:"Les jours-soldes de tous les détenteurs combinés (1 $rkuSOL = 1 point par jour), depuis l'historique d'offre on-chain. Croît en direct.",
          liveBadge:"En direct"
        },
        bn: {
          snapBadge:"স্ন্যাপশট · 25 নভে 2026",
          footerSnap:"স্ন্যাপশট · 25 নভে 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · স্টেকিং লেজার",
          langLabel:"ভাষা",
          kicker:"Raiku · Solana-তে লিকুইড স্টেকিং",
          heroTitle:"Raiku-তে স্টেক করা সব SOL, সবার চোখের সামনে।",
          heroSub:"$rkuSOL হলো Raiku-এর লিকুইড স্টেকিং টোকেন। এই পাবলিক পেজটি ট্র্যাক করে এর পেছনে কত SOL স্টেক করা আছে, পুলের মূল্য কত, কতগুলো ওয়ালেট এটি ধরে রেখেছে এবং লঞ্চের পর থেকে মোট পরিমাণ কীভাবে বদলেছে — সবই পাবলিক, যাচাইযোগ্য সূত্র থেকে।",
          statStaked:"মোট স্টেক করা SOL",
          heroFigSub:"Raiku-এর ভ্যালিডেটর পুলের মাধ্যমে স্টেক করা এবং $rkuSOL দ্বারা প্রতিনিধিত্ব করা — এমন একটি টোকেন যা Solana DeFi জুড়ে লিকুইড থেকেও আয় করে চলে।",
          statTvl:"মোট লক করা মূল্য",
          statTvlSub:"স্টেক পুলের মার্কিন ডলার মূল্য (DefiLlama)।",
          statHolders:"মোট হোল্ডার",
          statHoldersSub:"$rkuSOL ধরে রাখা ওয়ালেট (Phantom)।",
          statSupply:"$rkuSOL সরবরাহ",
          statSupplySub:"প্রচলনে থাকা টোকেন (Phantom)।",
          statApy:"স্টেকিং APY",
          statApySub:"শেষ 10 ইপকের বাস্তবায়িত ইল্ড (Sanctum)।",
          statRate:"বিনিময় হার",
          statRateSub:"1 $rkuSOL প্রতি SOL, স্টেক ÷ সরবরাহ থেকে প্রাপ্ত।",
          statPrice:"$rkuSOL মূল্য",
          statPriceSub:"TVL ÷ সরবরাহ থেকে প্রাপ্ত (DefiLlama, Phantom)।",
          chartTitle:"স্টেকিং অগ্রগতি",
          chartTag:"TVL · USD · দৈনিক",
          chartIntro:"পুলের মোট লক করা মূল্য, দিনের পর দিন, যেদিন থেকে DefiLlama 19 সেপ্টেম্বর 2026-এ Raiku Staked SOL ট্র্যাক করা শুরু করেছে।",
          range30:"শেষ 30 দিন",
          rangeAll:"সব সময়",
          chg30Label:"30-দিনের পরিবর্তন",
          chg7Label:"7-দিনের পরিবর্তন",
          athNow:"এখন",
          athOf:"সর্বকালের সর্বোচ্চের",
          athHigh:"সর্বকালের সর্বোচ্চ",
          pointsTitle:"হোল্ডার পয়েন্ট",
          pointsTag:"ফার্মিং · অবস্থা",
          pointsStatusTitle:"এখনো কোনো অফিসিয়াল পয়েন্ট প্রোগ্রাম নেই",
          pointsStatusBody:"এই স্ন্যাপশট পর্যন্ত, Raiku $rkuSOL হোল্ডারদের জন্য কোনো পাবলিক পয়েন্ট প্রোগ্রাম চালায় না, এবং কোথাও অফিসিয়ালি কোনো পয়েন্ট মোট প্রকাশিত হয়নি। হোল্ডাররা আজ যা আয় করেন তা হলো ইল্ড: উপরের APY, যা ক্রমবর্ধমান $rkuSOL বিনিময় হারের মাধ্যমে পরিশোধিত হয়। Raiku যদি পয়েন্ট প্রোগ্রাম ঘোষণা করে, তা প্রথমে Raiku-এর অফিসিয়াল চ্যানেলেই আসবে — যেকোনো অনানুষ্ঠানিক পয়েন্ট দাবিকে সতর্কতার সাথে দেখুন।",
          trackerTitle:"আপনার নিজের পয়েন্ট লগ",
          trackerNote:"যেসব প্ল্যাটফর্ম $rkuSOL কার্যকলাপে পুরস্কার দেয় সেখানে পয়েন্ট ফার্ম করছেন? এখানে চলমান হিসাব রাখুন। এন্ট্রিগুলো শুধু এই পেজ খোলা থাকলেই থাকে — কিছুই সংরক্ষিত বা কোথাও পাঠানো হয় না।",
          platformLabel:"প্ল্যাটফর্ম",
          pointsLabel:"পয়েন্ট",
          noteLabel:"নোট (ঐচ্ছিক)",
          addBtn:"এন্ট্রি যোগ করুন",
          optOther:"অন্যান্য",
          emptyLog:"এখনো কোনো এন্ট্রি নেই।",
          totalPoints:"মোট লগ করা পয়েন্ট",
          deleteLabel:"মুছুন",
          aboutTitle:"ইল্ড কোথা থেকে আসে",
          aboutTag:"$rkuSOL · আয়",
          aboutIntro:"একটি প্রচলিত লিকুইড স্টেকিং টোকেন ইনফ্লেশন পুরস্কার থেকে এবং সর্বোচ্চ MEV থেকে আয় করে। $rkuSOL এর উপরে তৃতীয় একটি উৎস যোগ করে: Raiku-এর ব্লকস্পেস সমন্বয় নিলামের আয়।",
          earn1T:"স্টেকিং পুরস্কার",
          earn1B:"Raiku-এর ভ্যালিডেটরে স্টেক করা SOL Solana নেটওয়ার্কের ইনফ্লেশন পুরস্কার আয় করে। ভ্যালিডেটর 0% কমিশন এবং 0% MEV কমিশন নেয়, তাই পুরস্কার পুরোপুরি স্টেকারদের কাছে যায়।",
          earn2T:"MEV",
          earn2B:"ব্লক তৈরি করার সময় ভ্যালিডেটর যে সর্বোচ্চ উত্তোলনযোগ্য মূল্য ধরে, তা পুলের সাথে ভাগ করা হয়, যা সময়ের সাথে $rkuSOL বিনিময় হার বাড়ায়।",
          earn3T:"নিলামের আয়",
          earn3B:"Raiku Ahead-of-Time (AOT) এবং Just-in-Time (JIT) নিলামের মাধ্যমে নিশ্চিত ব্লকস্পেস বিক্রি করে সেই ট্রেডিং ফার্মদের কাছে যাদের নিশ্চিত অন্তর্ভুক্তি দরকার। সেই সমন্বয় আয় $rkuSOL হোল্ডারদের কাছে ফিরে যায় — Solana LST-এর জন্য প্রথম।",
          howTitle:"তিন ধাপে স্টেক করুন",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com খুলুন এবং Phantom বা Solflare-এর মতো একটি Solana ওয়ালেট সংযুক্ত করুন।",
          step2:"স্টেক করার SOL-এর পরিমাণ দিন এবং নিশ্চিত করুন। বিনিময়ে আপনি দিনের বিনিময় হারে $rkuSOL পাবেন।",
          step3:"আয় করতে $rkuSOL ধরে রাখুন, Solana DeFi জুড়ে ব্যবহার করুন, অথবা একই পেজ থেকে যেকোনো সময় SOL-এ আনস্টেক করুন।",
          stakeBtn:"stake.raiku.com-এ স্টেক করুন",
          sourcesTitle:"উৎস",
          srcLlama:"আজকের TVL এবং সর্বকালের সর্বোচ্চসহ সম্পূর্ণ দৈনিক TVL ইতিহাস।",
          srcPhantom:"$rkuSOL মিন্টের হোল্ডার সংখ্যা এবং প্রচলিত সরবরাহ।",
          srcSanctum:"শেষ 10 ইপকে $rkuSOL-এর বাস্তবায়িত APY।",
          srcRaiku:"Raiku-এর অফিসিয়াল স্টেকিং পেজ — মোট স্টেক করা SOL এবং লাইভ বিনিময় হার।",
          srcCompass:"ভ্যালিডেটর প্রোফাইল: কমিশন, আপটাইম এবং পারফরম্যান্স।",
          srcBrandName:"ব্র্যান্ড",
          srcBrand:"এই পেজের রঙ এবং টাইপ Raiku-এর অফিসিয়াল ব্র্যান্ড কিট অনুসরণ করে: Paper, Ink এবং Geist।",
          footerLeft:"একটি স্বাধীন কমিউনিটি ড্যাশবোর্ড। Raiku-এর সাথে অধিভুক্ত নয়।",
          chartAria:"মার্কিন ডলারে $rkuSOL মোট লক করা মূল্যের লাইন চার্ট",
          statScore:"মোট হোল্ডার স্কোর",
          statScoreSub:"সব হোল্ডারের ব্যালেন্স-দিন একত্রে (1 $rkuSOL = প্রতিদিন 1 পয়েন্ট), অন-চেইন সরবরাহ ইতিহাস থেকে। লাইভ বাড়ে।",
          liveBadge:"লাইভ"
        },
        pt: {
          snapBadge:"Instantâneo · 25 nov 2026",
          footerSnap:"INSTANTÂNEO · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTRO DE STAKING",
          langLabel:"Idioma",
          kicker:"Raiku · Liquid staking na Solana",
          heroTitle:"Todo o SOL em staking com a Raiku, à vista de todos.",
          heroSub:"$rkuSOL é o token de liquid staking da Raiku. Esta página pública acompanha quanto SOL está em staking por trás dele, quanto vale o pool, quantas carteiras o detêm e como o total se moveu desde o lançamento — tudo a partir de fontes públicas e verificáveis.",
          statStaked:"Total de SOL em staking",
          heroFigSub:"Em staking pelo pool de validadores da Raiku e representado pelo $rkuSOL — um token que continua rendendo enquanto permanece líquido em todo o Solana DeFi.",
          statTvl:"Valor total bloqueado",
          statTvlSub:"Valor em dólares do pool de staking (DefiLlama).",
          statHolders:"Total de holders",
          statHoldersSub:"Carteiras que detêm $rkuSOL (Phantom).",
          statSupply:"Oferta de $rkuSOL",
          statSupplySub:"Tokens em circulação (Phantom).",
          statApy:"APY de staking",
          statApySub:"Rendimento realizado nas últimas 10 épocas (Sanctum).",
          statRate:"Taxa de câmbio",
          statRateSub:"SOL por 1 $rkuSOL, implícito por stake ÷ oferta.",
          statPrice:"Preço do $rkuSOL",
          statPriceSub:"Implícito por TVL ÷ oferta (DefiLlama, Phantom).",
          chartTitle:"Progresso do staking",
          chartTag:"TVL · USD · Diário",
          chartIntro:"O valor total bloqueado do pool, dia após dia, desde que a DefiLlama começou a acompanhar o Raiku Staked SOL em 19 de setembro de 2026.",
          range30:"Últimos 30 dias",
          rangeAll:"Desde o início",
          chg30Label:"Variação em 30 dias",
          chg7Label:"Variação em 7 dias",
          athNow:"Agora",
          athOf:"do recorde histórico",
          athHigh:"Recorde histórico",
          pointsTitle:"Pontos de holders",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Nenhum programa oficial de pontos — ainda",
          pointsStatusBody:"Neste instantâneo, a Raiku não tem nenhum programa público de pontos para holders de $rkuSOL, e nenhum total de pontos é publicado oficialmente. O que os holders ganham hoje é rendimento: o APY acima, pago por meio de uma taxa de câmbio do $rkuSOL crescente. Se a Raiku anunciar um programa de pontos, ele aparecerá primeiro nos canais oficiais — trate qualquer alegação de pontos não oficial com cautela.",
          trackerTitle:"Seu próprio registro de pontos",
          trackerNote:"Faz farming de pontos em plataformas que recompensam atividade com $rkuSOL? Mantenha a contagem aqui. As entradas vivem apenas enquanto esta página está aberta — nada é salvo nem enviado a lugar nenhum.",
          platformLabel:"Plataforma",
          pointsLabel:"Pontos",
          noteLabel:"Nota (opcional)",
          addBtn:"Adicionar entrada",
          optOther:"Outro",
          emptyLog:"Nenhuma entrada ainda.",
          totalPoints:"Total de pontos registrados",
          deleteLabel:"Excluir",
          aboutTitle:"De onde vem o rendimento",
          aboutTag:"$rkuSOL · Ganhos",
          aboutIntro:"Um token de liquid staking convencional ganha com recompensas de inflação e, no máximo, MEV. O $rkuSOL adiciona uma terceira fonte: a receita dos leilões de coordenação de espaço de bloco da Raiku.",
          earn1T:"Recompensas de staking",
          earn1B:"O SOL em staking com o validador da Raiku ganha as recompensas de inflação da rede Solana. O validador cobra 0% de comissão e 0% de comissão de MEV, então as recompensas passam integralmente aos stakers.",
          earn2T:"MEV",
          earn2B:"O valor máximo extraível capturado pelo validador ao produzir blocos é compartilhado com o pool, elevando a taxa de câmbio do $rkuSOL ao longo do tempo.",
          earn3T:"Receita de leilões",
          earn3B:"A Raiku vende espaço de bloco garantido por meio de leilões Ahead-of-Time (AOT) e Just-in-Time (JIT) para firmas de trading que precisam de inclusão certa. Essa receita de coordenação volta aos holders de $rkuSOL — algo inédito para um LST da Solana.",
          howTitle:"Faça staking em três passos",
          howTag:"stake.raiku.com",
          step1:"Abra stake.raiku.com e conecte uma carteira Solana como Phantom ou Solflare.",
          step2:"Insira a quantidade de SOL e confirme. Você recebe $rkuSOL em troca, à taxa de câmbio do dia.",
          step3:"Segure $rkuSOL para ganhar, use-o em todo o Solana DeFi ou retire para SOL a qualquer momento na mesma página.",
          stakeBtn:"Fazer staking em stake.raiku.com",
          sourcesTitle:"Fontes",
          srcLlama:"O TVL de hoje e todo o histórico diário de TVL, incluindo o recorde histórico.",
          srcPhantom:"Número de holders e oferta circulante do mint $rkuSOL.",
          srcSanctum:"APY realizado do $rkuSOL nas últimas 10 épocas.",
          srcRaiku:"A página oficial de staking da Raiku — total de SOL em staking e a taxa de câmbio ao vivo.",
          srcCompass:"Perfil do validador: comissão, tempo de atividade e desempenho.",
          srcBrandName:"Marca",
          srcBrand:"As cores e a tipografia desta página seguem o kit de marca oficial da Raiku: Paper, Ink e Geist.",
          footerLeft:"Um painel comunitário independente. Sem afiliação com a Raiku.",
          chartAria:"Gráfico de linha do valor total bloqueado do $rkuSOL em dólares americanos",
          statScore:"Pontuação total dos holders",
          statScoreSub:"Os dias-saldo de todos os holders combinados (1 $rkuSOL = 1 ponto por dia), a partir do histórico de oferta on-chain. Cresce ao vivo.",
          liveBadge:"Ao vivo"
        },
        ur: {
          snapBadge:"اسنیپ شاٹ · 25 نومبر 2026",
          footerSnap:"اسنیپ شاٹ · 25 نومبر 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · اسٹیکنگ لیجر",
          langLabel:"زبان",
          kicker:"Raiku · Solana پر لیکویڈ اسٹیکنگ",
          heroTitle:"Raiku کے ساتھ اسٹیک کیا گیا تمام SOL، سب کے سامنے۔",
          heroSub:"$rkuSOL، Raiku کا لیکویڈ اسٹیکنگ ٹوکن ہے۔ یہ عوامی صفحہ ٹریک کرتا ہے کہ اس کے پیچھے کتنا SOL اسٹیک ہے، پول کی قیمت کتنی ہے، کتنے والیٹس اسے رکھتے ہیں، اور لانچ کے بعد سے مجموعی مقدار کیسے بدلی — یہ سب عوامی، قابل تصدیق ذرائع سے۔",
          statStaked:"کل اسٹیک شدہ SOL",
          heroFigSub:"Raiku کے ویلیڈیٹر پول کے ذریعے اسٹیک شدہ اور $rkuSOL سے ظاہر — ایک ٹوکن جو Solana DeFi بھر میں لیکویڈ رہتے ہوئے کمائی جاری رکھتا ہے۔",
          statTvl:"کل مقفل قدر",
          statTvlSub:"اسٹیک پول کی امریکی ڈالر میں قدر (DefiLlama)۔",
          statHolders:"کل ہولڈرز",
          statHoldersSub:"$rkuSOL رکھنے والے والیٹس (Phantom)۔",
          statSupply:"$rkuSOL سپلائی",
          statSupplySub:"گردش میں ٹوکنز (Phantom)۔",
          statApy:"اسٹیکنگ APY",
          statApySub:"آخری 10 ایپوکس میں حاصل شدہ پیداوار (Sanctum)۔",
          statRate:"شرح تبادلہ",
          statRateSub:"1 $rkuSOL کے بدلے SOL، اسٹیک ÷ سپلائی سے اخذ شدہ۔",
          statPrice:"$rkuSOL قیمت",
          statPriceSub:"TVL ÷ سپلائی سے اخذ شدہ (DefiLlama, Phantom)۔",
          chartTitle:"اسٹیکنگ کی پیش رفت",
          chartTag:"TVL · USD · روزانہ",
          chartIntro:"پول کی کل مقفل قدر، دن بہ دن، جب سے DefiLlama نے 19 ستمبر 2026 کو Raiku Staked SOL ٹریک کرنا شروع کیا۔",
          range30:"آخری 30 دن",
          rangeAll:"تمام وقت",
          chg30Label:"30 دن کی تبدیلی",
          chg7Label:"7 دن کی تبدیلی",
          athNow:"اب",
          athOf:"ہمہ وقت بلند ترین کا",
          athHigh:"ہمہ وقت بلند ترین",
          pointsTitle:"ہولڈر پوائنٹس",
          pointsTag:"فارمنگ · حیثیت",
          pointsStatusTitle:"ابھی کوئی سرکاری پوائنٹس پروگرام نہیں",
          pointsStatusBody:"اس اسنیپ شاٹ تک، Raiku $rkuSOL ہولڈرز کے لیے کوئی عوامی پوائنٹس پروگرام نہیں چلاتا، اور کہیں بھی سرکاری طور پر کوئی پوائنٹس مجموعہ شائع نہیں ہوتا۔ ہولڈرز آج جو کماتے ہیں وہ پیداوار ہے: اوپر والا APY، جو بڑھتی ہوئی $rkuSOL شرح تبادلہ کے ذریعے ادا ہوتا ہے۔ اگر Raiku پوائنٹس پروگرام کا اعلان کرے تو وہ پہلے اس کے سرکاری چینلز پر آئے گا — کسی بھی غیر سرکاری پوائنٹس دعوے کو احتیاط سے دیکھیں۔",
          trackerTitle:"آپ کا اپنا پوائنٹس لاگ",
          trackerNote:"ان پلیٹ فارمز پر پوائنٹس فارم کر رہے ہیں جو $rkuSOL سرگرمی پر انعام دیتے ہیں؟ یہاں چلتا ہوا حساب رکھیں۔ اندراجات صرف اس صفحے کے کھلے رہنے تک رہتے ہیں — کچھ بھی محفوظ یا کہیں بھیجا نہیں جاتا۔",
          platformLabel:"پلیٹ فارم",
          pointsLabel:"پوائنٹس",
          noteLabel:"نوٹ (اختیاری)",
          addBtn:"اندراج شامل کریں",
          optOther:"دیگر",
          emptyLog:"ابھی کوئی اندراج نہیں۔",
          totalPoints:"کل درج پوائنٹس",
          deleteLabel:"حذف کریں",
          aboutTitle:"پیداوار کہاں سے آتی ہے",
          aboutTag:"$rkuSOL · آمدنی",
          aboutIntro:"ایک روایتی لیکویڈ اسٹیکنگ ٹوکن افراط زر کے انعامات اور زیادہ سے زیادہ MEV سے کماتا ہے۔ $rkuSOL اس کے اوپر تیسرا ذریعہ جوڑتا ہے: Raiku کی بلاک اسپیس کوآرڈینیشن نیلامیوں کی آمدنی۔",
          earn1T:"اسٹیکنگ انعامات",
          earn1B:"Raiku کے ویلیڈیٹر کے ساتھ اسٹیک شدہ SOL، Solana نیٹ ورک کے افراط زر انعامات کماتا ہے۔ ویلیڈیٹر 0% کمیشن اور 0% MEV کمیشن لیتا ہے، لہٰذا انعامات مکمل طور پر اسٹیکرز کو ملتے ہیں۔",
          earn2T:"MEV",
          earn2B:"بلاکس بناتے وقت ویلیڈیٹر جو زیادہ سے زیادہ قابل اخذ قدر پکڑتا ہے وہ پول کے ساتھ بانٹی جاتی ہے، جو وقت کے ساتھ $rkuSOL شرح تبادلہ کو بڑھاتی ہے۔",
          earn3T:"نیلامی آمدنی",
          earn3B:"Raiku Ahead-of-Time (AOT) اور Just-in-Time (JIT) نیلامیوں کے ذریعے ضمانت شدہ بلاک اسپیس ان ٹریڈنگ فرموں کو بیچتا ہے جنہیں یقینی شمولیت چاہیے۔ وہ کوآرڈینیشن آمدنی $rkuSOL ہولڈرز کو واپس جاتی ہے — Solana LST کے لیے پہلی بار۔",
          howTitle:"تین مراحل میں اسٹیک کریں",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com کھولیں اور Phantom یا Solflare جیسا Solana والیٹ منسلک کریں۔",
          step2:"اسٹیک کرنے کے لیے SOL کی مقدار درج کریں اور تصدیق کریں۔ بدلے میں آپ کو دن کی شرح تبادلہ پر $rkuSOL ملتا ہے۔",
          step3:"کمانے کے لیے $rkuSOL رکھیں، Solana DeFi بھر میں استعمال کریں، یا اسی صفحے سے کسی بھی وقت SOL میں ان اسٹیک کریں۔",
          stakeBtn:"stake.raiku.com پر اسٹیک کریں",
          sourcesTitle:"ذرائع",
          srcLlama:"آج کا TVL اور ہمہ وقت بلند ترین سمیت مکمل روزانہ TVL تاریخ۔",
          srcPhantom:"$rkuSOL منٹ کے ہولڈرز کی تعداد اور گردش سپلائی۔",
          srcSanctum:"آخری 10 ایپوکس میں $rkuSOL کا حاصل شدہ APY۔",
          srcRaiku:"Raiku کا سرکاری اسٹیکنگ صفحہ — کل اسٹیک شدہ SOL اور لائیو شرح تبادلہ۔",
          srcCompass:"ویلیڈیٹر پروفائل: کمیشن، اپ ٹائم اور کارکردگی۔",
          srcBrandName:"برانڈ",
          srcBrand:"اس صفحے کے رنگ اور ٹائپ Raiku کے سرکاری برانڈ کٹ کی پیروی کرتے ہیں: Paper، Ink اور Geist۔",
          footerLeft:"ایک آزاد کمیونٹی ڈیش بورڈ۔ Raiku سے وابستہ نہیں۔",
          chartAria:"امریکی ڈالر میں $rkuSOL کل مقفل قدر کا لائن چارٹ",
          statScore:"کل ہولڈر اسکور",
          statScoreSub:"تمام ہولڈرز کے بیلنس-دن یکجا (1 $rkuSOL = روزانہ 1 پوائنٹ)، آن چین سپلائی تاریخ سے۔ لائیو بڑھتا ہے۔",
          liveBadge:"لائیو"
        },
        de: {
          snapBadge:"Momentaufnahme · 25. Nov. 2026",
          footerSnap:"MOMENTAUFNAHME · 25. NOV. 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKING-LEDGER",
          langLabel:"Sprache",
          kicker:"Raiku · Liquid Staking auf Solana",
          heroTitle:"Jeder mit Raiku gestakte SOL, offen sichtbar.",
          heroSub:"$rkuSOL ist Raikus Liquid-Staking-Token. Diese öffentliche Seite verfolgt, wie viel SOL dahinter gestakt ist, was der Pool wert ist, wie viele Wallets ihn halten und wie sich die Summe seit dem Start bewegt hat — alles aus öffentlichen, überprüfbaren Quellen.",
          statStaked:"SOL insgesamt gestakt",
          heroFigSub:"Über Raikus Validator-Pool gestakt und durch $rkuSOL repräsentiert — ein Token, der weiter verdient, während er im gesamten Solana DeFi liquide bleibt.",
          statTvl:"Gesamtwert gesperrt",
          statTvlSub:"US-Dollar-Wert des Stake-Pools (DefiLlama).",
          statHolders:"Halter insgesamt",
          statHoldersSub:"Wallets, die $rkuSOL halten (Phantom).",
          statSupply:"$rkuSOL-Angebot",
          statSupplySub:"Token im Umlauf (Phantom).",
          statApy:"Staking-APY",
          statApySub:"Realisierter Ertrag der letzten 10 Epochen (Sanctum).",
          statRate:"Wechselkurs",
          statRateSub:"SOL pro 1 $rkuSOL, impliziert durch Stake ÷ Angebot.",
          statPrice:"$rkuSOL-Preis",
          statPriceSub:"Impliziert durch TVL ÷ Angebot (DefiLlama, Phantom).",
          chartTitle:"Staking-Fortschritt",
          chartTag:"TVL · USD · Täglich",
          chartIntro:"Der Gesamtwert des Pools, Tag für Tag, seit DefiLlama Raiku Staked SOL ab dem 19. September 2026 verfolgt.",
          range30:"Letzte 30 Tage",
          rangeAll:"Gesamtzeitraum",
          chg30Label:"30-Tage-Änderung",
          chg7Label:"7-Tage-Änderung",
          athNow:"Jetzt",
          athOf:"des Allzeithochs",
          athHigh:"Allzeithoch",
          pointsTitle:"Halter-Punkte",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Noch kein offizielles Punkteprogramm",
          pointsStatusBody:"Stand dieser Momentaufnahme betreibt Raiku kein öffentliches Punkteprogramm für $rkuSOL-Halter, und nirgendwo offiziell wird eine Punktesumme veröffentlicht. Was Halter heute verdienen, ist Ertrag: die APY oben, gezahlt über einen steigenden $rkuSOL-Wechselkurs. Falls Raiku ein Punkteprogramm ankündigt, erscheint es zuerst auf Raikus offiziellen Kanälen — behandeln Sie jede inoffizielle Punktebehauptung mit Vorsicht.",
          trackerTitle:"Ihr eigenes Punkteprotokoll",
          trackerNote:"Farmen Sie Punkte auf Plattformen, die $rkuSOL-Aktivität belohnen? Führen Sie hier eine laufende Bilanz. Einträge leben nur, solange diese Seite offen ist — nichts wird gespeichert oder irgendwohin gesendet.",
          platformLabel:"Plattform",
          pointsLabel:"Punkte",
          noteLabel:"Notiz (optional)",
          addBtn:"Eintrag hinzufügen",
          optOther:"Andere",
          emptyLog:"Noch keine Einträge.",
          totalPoints:"Punkte insgesamt protokolliert",
          deleteLabel:"Löschen",
          aboutTitle:"Woher der Ertrag kommt",
          aboutTag:"$rkuSOL · Einnahmen",
          aboutIntro:"Ein herkömmlicher Liquid-Staking-Token verdient an Inflationsbelohnungen und bestenfalls an MEV. $rkuSOL legt eine dritte Quelle obendrauf: die Einnahmen aus Raikus Auktionen zur Koordination von Blockspace.",
          earn1T:"Staking-Belohnungen",
          earn1B:"Mit Raikus Validator gestakter SOL verdient die Inflationsbelohnungen des Solana-Netzwerks. Der Validator verlangt 0 % Kommission und 0 % MEV-Kommission, sodass Belohnungen vollständig an Staker weitergegeben werden.",
          earn2T:"MEV",
          earn2B:"Der maximal extrahierbare Wert, den der Validator bei der Blockproduktion einfängt, wird mit dem Pool geteilt und hebt den $rkuSOL-Wechselkurs im Laufe der Zeit.",
          earn3T:"Auktionseinnahmen",
          earn3B:"Raiku verkauft garantierten Blockspace über Ahead-of-Time- (AOT) und Just-in-Time-Auktionen (JIT) an Tradingfirmen, die sichere Aufnahme brauchen. Diese Koordinationseinnahmen fließen an $rkuSOL-Halter zurück — eine Premiere für ein Solana-LST.",
          howTitle:"In drei Schritten staken",
          howTag:"stake.raiku.com",
          step1:"Öffnen Sie stake.raiku.com und verbinden Sie eine Solana-Wallet wie Phantom oder Solflare.",
          step2:"Geben Sie den SOL-Betrag ein und bestätigen Sie. Sie erhalten dafür $rkuSOL zum Wechselkurs des Tages.",
          step3:"Halten Sie $rkuSOL zum Verdienen, nutzen Sie ihn im gesamten Solana DeFi oder staken Sie ihn jederzeit auf derselben Seite zurück zu SOL aus.",
          stakeBtn:"Auf stake.raiku.com staken",
          sourcesTitle:"Quellen",
          srcLlama:"TVL heute und die vollständige tägliche TVL-Historie einschließlich Allzeithoch.",
          srcPhantom:"Halterzahl und umlaufendes Angebot des $rkuSOL-Mints.",
          srcSanctum:"Realisierte APY für $rkuSOL über die letzten 10 Epochen.",
          srcRaiku:"Raikus offizielle Staking-Seite — insgesamt gestakter SOL und der Live-Wechselkurs.",
          srcCompass:"Validatorprofil: Kommission, Uptime und Leistung.",
          srcBrandName:"Marke",
          srcBrand:"Farben und Schrift dieser Seite folgen Raikus offiziellem Brand-Kit: Paper, Ink und Geist.",
          footerLeft:"Ein unabhängiges Community-Dashboard. Nicht mit Raiku verbunden.",
          chartAria:"Liniendiagramm des Gesamtwerts von $rkuSOL in US-Dollar",
          statScore:"Gesamtpunktzahl der Halter",
          statScoreSub:"Die Saldo-Tage aller Halter kombiniert (1 $rkuSOL = 1 Punkt pro Tag), aus der On-Chain-Angebotshistorie. Wächst live.",
          liveBadge:"Live"
        },
        ja: {
          snapBadge:"スナップショット · 2026年11月25日",
          footerSnap:"スナップショット · 2026年11月25日 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ステーキング台帳",
          langLabel:"言語",
          kicker:"Raiku · Solanaのリキッドステーキング",
          heroTitle:"RaikuにステークされたすべてのSOLを、一目で。",
          heroSub:"$rkuSOLはRaikuのリキッドステーキングトークンです。この公開ページでは、その裏付けとしてステークされたSOLの量、プールの価値、保有ウォレット数、そしてローンチ以降の合計の推移を、すべて公開・検証可能なソースから追跡します。",
          statStaked:"ステーク済みSOL合計",
          heroFigSub:"Raikuのバリデータプールを通じてステークされ、$rkuSOLで表されます。Solana DeFi全体で流動性を保ちながら稼ぎ続けるトークンです。",
          statTvl:"総ロック価値",
          statTvlSub:"ステークプールの米ドル価値（DefiLlama）。",
          statHolders:"ホルダー総数",
          statHoldersSub:"$rkuSOLを保有するウォレット（Phantom）。",
          statSupply:"$rkuSOL供給量",
          statSupplySub:"流通中のトークン（Phantom）。",
          statApy:"ステーキングAPY",
          statApySub:"直近10エポックの実現利回り（Sanctum）。",
          statRate:"交換レート",
          statRateSub:"1 $rkuSOLあたりのSOL（ステーク÷供給量から算出）。",
          statPrice:"$rkuSOL価格",
          statPriceSub:"TVL÷供給量から算出（DefiLlama、Phantom）。",
          chartTitle:"ステーキングの進捗",
          chartTag:"TVL · USD · 日次",
          chartIntro:"DefiLlamaが2026年9月19日にRaiku Staked SOLの追跡を開始して以来の、プールの総ロック価値の日次推移です。",
          range30:"直近30日",
          rangeAll:"全期間",
          chg30Label:"30日間の変化",
          chg7Label:"7日間の変化",
          athNow:"現在",
          athOf:"過去最高比",
          athHigh:"過去最高",
          pointsTitle:"ホルダーポイント",
          pointsTag:"ファーミング · 状況",
          pointsStatusTitle:"公式ポイントプログラムはまだありません",
          pointsStatusBody:"このスナップショット時点で、Raikuは$rkuSOLホルダー向けの公開ポイントプログラムを実施しておらず、ポイント合計は公式にはどこにも公表されていません。ホルダーが現在得ているのは利回りです。上記のAPYが、上昇する$rkuSOL交換レートを通じて支払われます。Raikuがポイントプログラムを発表する場合、まず公式チャネルに掲載されます。非公式のポイント主張にはご注意ください。",
          trackerTitle:"あなた自身のポイント記録",
          trackerNote:"$rkuSOLの活動に報酬を与えるプラットフォームでポイントをファーミングしていますか？ここで累計を記録できます。エントリはこのページを開いている間だけ保持され、保存も送信もされません。",
          platformLabel:"プラットフォーム",
          pointsLabel:"ポイント",
          noteLabel:"メモ（任意）",
          addBtn:"エントリを追加",
          optOther:"その他",
          emptyLog:"まだエントリがありません。",
          totalPoints:"記録したポイント合計",
          deleteLabel:"削除",
          aboutTitle:"利回りの源泉",
          aboutTag:"$rkuSOL · 収益",
          aboutIntro:"従来のリキッドステーキングトークンはインフレ報酬と、せいぜいMEVから収益を得ます。$rkuSOLはその上に第三の源泉を積み重ねます。Raikuのブロックスペース調整オークションの収益です。",
          earn1T:"ステーキング報酬",
          earn1B:"RaikuのバリデータにステークされたSOLは、Solanaネットワークのインフレ報酬を得ます。バリデータは手数料0%、MEV手数料0%のため、報酬は全額ステーカーに還元されます。",
          earn2T:"MEV",
          earn2B:"ブロック生成時にバリデータが捉える最大抽出可能価値はプールと共有され、時間とともに$rkuSOLの交換レートを引き上げます。",
          earn3T:"オークション収益",
          earn3B:"RaikuはAhead-of-Time（AOT）およびJust-in-Time（JIT）オークションを通じて、確実な取り込みを必要とするトレーディング会社に保証付きブロックスペースを販売します。その調整収益は$rkuSOLホルダーに還元されます。SolanaのLSTでは初の仕組みです。",
          howTitle:"3ステップでステーク",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.comを開き、PhantomやSolflareなどのSolanaウォレットを接続します。",
          step2:"ステークするSOLの量を入力して確認します。その日の交換レートで$rkuSOLを受け取ります。",
          step3:"$rkuSOLを保有して稼ぐ、Solana DeFi全体で使う、または同じページからいつでもSOLにアンステークできます。",
          stakeBtn:"stake.raiku.comでステーク",
          sourcesTitle:"ソース",
          srcLlama:"本日のTVLと、過去最高を含むTVLの日次履歴全体。",
          srcPhantom:"$rkuSOLミントのホルダー数と流通供給量。",
          srcSanctum:"直近10エポックの$rkuSOL実現APY。",
          srcRaiku:"Raiku公式ステーキングページ — ステーク済みSOL合計とライブ交換レート。",
          srcCompass:"バリデータプロフィール：手数料、稼働率、パフォーマンス。",
          srcBrandName:"ブランド",
          srcBrand:"このページの色と書体はRaiku公式ブランドキット（Paper、Ink、Geist）に従っています。",
          footerLeft:"独立したコミュニティダッシュボードです。Raikuとは提携していません。",
          chartAria:"$rkuSOL総ロック価値（米ドル）の折れ線グラフ",
          statScore:"ホルダー総スコア",
          statScoreSub:"全ホルダーの残高日数の合計（1 $rkuSOL = 1日1ポイント）。オンチェーン供給履歴から算出。ライブで増加します。",
          liveBadge:"ライブ"
        },
        tr: {
          snapBadge:"Anlık görüntü · 25 Kas 2026",
          footerSnap:"ANLIK GÖRÜNTÜ · 25 KAS 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKING DEFTERİ",
          langLabel:"Dil",
          kicker:"Raiku · Solana'da likit staking",
          heroTitle:"Raiku ile stake edilen her SOL, herkesin gözü önünde.",
          heroSub:"$rkuSOL, Raiku'nun likit staking tokenıdır. Bu herkese açık sayfa, arkasında ne kadar SOL stake edildiğini, havuzun değerini, kaç cüzdanın tuttuğunu ve toplamın lansmandan bu yana nasıl hareket ettiğini izler — hepsi herkese açık, doğrulanabilir kaynaklardan.",
          statStaked:"Toplam stake edilen SOL",
          heroFigSub:"Raiku'nun doğrulayıcı havuzu üzerinden stake edilir ve $rkuSOL ile temsil edilir — Solana DeFi genelinde likit kalırken kazanmaya devam eden bir token.",
          statTvl:"Toplam kilitli değer",
          statTvlSub:"Stake havuzunun ABD doları değeri (DefiLlama).",
          statHolders:"Toplam sahip",
          statHoldersSub:"$rkuSOL tutan cüzdanlar (Phantom).",
          statSupply:"$rkuSOL arzı",
          statSupplySub:"Dolaşımdaki tokenlar (Phantom).",
          statApy:"Staking APY",
          statApySub:"Son 10 epoch'ta gerçekleşen getiri (Sanctum).",
          statRate:"Döviz kuru",
          statRateSub:"1 $rkuSOL başına SOL, stake ÷ arz ile ima edilir.",
          statPrice:"$rkuSOL fiyatı",
          statPriceSub:"TVL ÷ arz ile ima edilir (DefiLlama, Phantom).",
          chartTitle:"Staking ilerlemesi",
          chartTag:"TVL · USD · Günlük",
          chartIntro:"Havuzun toplam kilitli değeri, gün gün, DefiLlama'nın 19 Eylül 2026'da Raiku Staked SOL'u izlemeye başlamasından bu yana.",
          range30:"Son 30 gün",
          rangeAll:"Tüm zamanlar",
          chg30Label:"30 günlük değişim",
          chg7Label:"7 günlük değişim",
          athNow:"Şimdi",
          athOf:"tüm zamanların en yükseğinin",
          athHigh:"Tüm zamanların en yükseği",
          pointsTitle:"Sahip puanları",
          pointsTag:"Farming · Durum",
          pointsStatusTitle:"Henüz resmi puan programı yok",
          pointsStatusBody:"Bu anlık görüntü itibarıyla Raiku, $rkuSOL sahipleri için herkese açık bir puan programı yürütmüyor ve hiçbir puan toplamı resmi olarak yayınlanmıyor. Sahiplerin bugün kazandığı getiridir: yukarıdaki APY, yükselen $rkuSOL döviz kuru üzerinden ödenir. Raiku bir puan programı duyurursa, önce resmi kanallarında görünür — resmi olmayan her puan iddiasına dikkatle yaklaşın.",
          trackerTitle:"Kendi puan günlüğünüz",
          trackerNote:"$rkuSOL etkinliğini ödüllendiren platformlarda puan mı farmlıyorsunuz? Burada güncel bir toplam tutun. Girdiler yalnızca bu sayfa açıkken yaşar — hiçbir şey saklanmaz veya bir yere gönderilmez.",
          platformLabel:"Platform",
          pointsLabel:"Puan",
          noteLabel:"Not (isteğe bağlı)",
          addBtn:"Girdi ekle",
          optOther:"Diğer",
          emptyLog:"Henüz girdi yok.",
          totalPoints:"Kaydedilen toplam puan",
          deleteLabel:"Sil",
          aboutTitle:"Getiri nereden geliyor",
          aboutTag:"$rkuSOL · Kazançlar",
          aboutIntro:"Geleneksel bir likit staking tokenı enflasyon ödüllerinden ve en fazla MEV'den kazanır. $rkuSOL bunun üzerine üçüncü bir kaynak ekler: Raiku'nun blok alanı koordinasyon müzayedelerinin geliri.",
          earn1T:"Staking ödülleri",
          earn1B:"Raiku'nun doğrulayıcısıyla stake edilen SOL, Solana ağının enflasyon ödüllerini kazanır. Doğrulayıcı %0 komisyon ve %0 MEV komisyonu alır, bu yüzden ödüller staker'lara eksiksiz geçer.",
          earn2T:"MEV",
          earn2B:"Doğrulayıcının blok üretirken yakaladığı maksimum çıkarılabilir değer havuzla paylaşılır ve $rkuSOL döviz kurunu zamanla yükseltir.",
          earn3T:"Müzayede geliri",
          earn3B:"Raiku, kesin dahil edilme ihtiyacı olan trading firmalarına Ahead-of-Time (AOT) ve Just-in-Time (JIT) müzayedeleriyle garantili blok alanı satar. Bu koordinasyon geliri $rkuSOL sahiplerine geri döner — bir Solana LST'si için ilk.",
          howTitle:"Üç adımda stake edin",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com'u açın ve Phantom veya Solflare gibi bir Solana cüzdanı bağlayın.",
          step2:"Stake edilecek SOL miktarını girin ve onaylayın. Karşılığında günün döviz kuruyla $rkuSOL alırsınız.",
          step3:"Kazanmak için $rkuSOL tutun, Solana DeFi genelinde kullanın veya aynı sayfadan istediğiniz zaman SOL'a unstake edin.",
          stakeBtn:"stake.raiku.com'da stake edin",
          sourcesTitle:"Kaynaklar",
          srcLlama:"Bugünkü TVL ve tüm zamanların en yükseği dahil tam günlük TVL geçmişi.",
          srcPhantom:"$rkuSOL mint'inin sahip sayısı ve dolaşımdaki arzı.",
          srcSanctum:"Son 10 epoch'ta $rkuSOL için gerçekleşen APY.",
          srcRaiku:"Raiku'nun resmi staking sayfası — toplam stake edilen SOL ve canlı döviz kuru.",
          srcCompass:"Doğrulayıcı profili: komisyon, çalışma süresi ve performans.",
          srcBrandName:"Marka",
          srcBrand:"Bu sayfanın renkleri ve yazı tipi Raiku'nun resmi marka kitini izler: Paper, Ink ve Geist.",
          footerLeft:"Bağımsız bir topluluk panosu. Raiku ile bağlantılı değildir.",
          chartAria:"ABD doları cinsinden $rkuSOL toplam kilitli değerinin çizgi grafiği",
          statScore:"Toplam sahip skoru",
          statScoreSub:"Tüm sahiplerin bakiye-günleri birleşik (1 $rkuSOL = günde 1 puan), zincir üstü arz geçmişinden. Canlı büyür.",
          liveBadge:"Canlı"
        },
        ko: {
          snapBadge:"스냅샷 · 2026년 11월 25일",
          footerSnap:"스냅샷 · 2026년 11월 25일 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · 스테이킹 원장",
          langLabel:"언어",
          kicker:"Raiku · Solana의 리퀴드 스테이킹",
          heroTitle:"Raiku에 스테이킹된 모든 SOL을 한눈에.",
          heroSub:"$rkuSOL은 Raiku의 리퀴드 스테이킹 토큰입니다. 이 공개 페이지는 그 뒤에 스테이킹된 SOL의 양, 풀의 가치, 보유 지갑 수, 그리고 출시 이후 총량의 변화를 모두 공개되고 검증 가능한 출처에서 추적합니다.",
          statStaked:"총 스테이킹된 SOL",
          heroFigSub:"Raiku의 검증자 풀을 통해 스테이킹되고 $rkuSOL로 표시됩니다. Solana DeFi 전반에서 유동성을 유지하면서 계속 수익을 내는 토큰입니다.",
          statTvl:"총 잠긴 가치",
          statTvlSub:"스테이크 풀의 미국 달러 가치 (DefiLlama).",
          statHolders:"총 홀더",
          statHoldersSub:"$rkuSOL을 보유한 지갑 (Phantom).",
          statSupply:"$rkuSOL 공급량",
          statSupplySub:"유통 중인 토큰 (Phantom).",
          statApy:"스테이킹 APY",
          statApySub:"최근 10 에포크의 실현 수익률 (Sanctum).",
          statRate:"환율",
          statRateSub:"1 $rkuSOL당 SOL, 스테이크 ÷ 공급량으로 산출.",
          statPrice:"$rkuSOL 가격",
          statPriceSub:"TVL ÷ 공급량으로 산출 (DefiLlama, Phantom).",
          chartTitle:"스테이킹 진행 상황",
          chartTag:"TVL · USD · 일별",
          chartIntro:"DefiLlama가 2026년 9월 19일 Raiku Staked SOL 추적을 시작한 이후 풀의 총 잠긴 가치의 일별 추이입니다.",
          range30:"최근 30일",
          rangeAll:"전체 기간",
          chg30Label:"30일 변화",
          chg7Label:"7일 변화",
          athNow:"현재",
          athOf:"사상 최고 대비",
          athHigh:"사상 최고",
          pointsTitle:"홀더 포인트",
          pointsTag:"파밍 · 상태",
          pointsStatusTitle:"아직 공식 포인트 프로그램이 없습니다",
          pointsStatusBody:"이 스냅샷 시점에 Raiku는 $rkuSOL 홀더를 위한 공개 포인트 프로그램을 운영하지 않으며, 포인트 총합은 공식적으로 어디에도 공개되지 않습니다. 홀더가 오늘 얻는 것은 수익률입니다. 위의 APY가 상승하는 $rkuSOL 환율을 통해 지급됩니다. Raiku가 포인트 프로그램을 발표하면 먼저 공식 채널에 나타납니다. 비공식 포인트 주장은 주의해서 보세요.",
          trackerTitle:"나만의 포인트 기록",
          trackerNote:"$rkuSOL 활동에 보상하는 플랫폼에서 포인트를 파밍 중인가요? 여기에 누적 기록을 남기세요. 항목은 이 페이지가 열려 있는 동안만 유지되며, 저장되거나 어디에도 전송되지 않습니다.",
          platformLabel:"플랫폼",
          pointsLabel:"포인트",
          noteLabel:"메모 (선택)",
          addBtn:"항목 추가",
          optOther:"기타",
          emptyLog:"아직 항목이 없습니다.",
          totalPoints:"기록된 총 포인트",
          deleteLabel:"삭제",
          aboutTitle:"수익률의 출처",
          aboutTag:"$rkuSOL · 수익",
          aboutIntro:"기존 리퀴드 스테이킹 토큰은 인플레이션 보상과 기껏해야 MEV에서 수익을 얻습니다. $rkuSOL은 그 위에 세 번째 출처를 쌓습니다. Raiku의 블록스페이스 조정 경매 수익입니다.",
          earn1T:"스테이킹 보상",
          earn1B:"Raiku의 검증자에 스테이킹된 SOL은 Solana 네트워크의 인플레이션 보상을 얻습니다. 검증자는 수수료 0%, MEV 수수료 0%를 받으므로 보상이 스테이커에게 전액 전달됩니다.",
          earn2T:"MEV",
          earn2B:"검증자가 블록을 생성하며 포착하는 최대 추출 가능 가치는 풀과 공유되어 시간이 지남에 따라 $rkuSOL 환율을 끌어올립니다.",
          earn3T:"경매 수익",
          earn3B:"Raiku는 확실한 포함이 필요한 트레이딩 회사에 Ahead-of-Time(AOT) 및 Just-in-Time(JIT) 경매를 통해 보장된 블록스페이스를 판매합니다. 그 조정 수익은 $rkuSOL 홀더에게 돌아갑니다. Solana LST 최초입니다.",
          howTitle:"3단계로 스테이킹",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com을 열고 Phantom이나 Solflare 같은 Solana 지갑을 연결하세요.",
          step2:"스테이킹할 SOL 양을 입력하고 확인하세요. 그날의 환율로 $rkuSOL을 받습니다.",
          step3:"$rkuSOL을 보유해 수익을 내거나, Solana DeFi 전반에서 사용하거나, 같은 페이지에서 언제든 SOL로 언스테이킹하세요.",
          stakeBtn:"stake.raiku.com에서 스테이킹",
          sourcesTitle:"출처",
          srcLlama:"오늘의 TVL과 사상 최고를 포함한 전체 일별 TVL 기록.",
          srcPhantom:"$rkuSOL 민트의 홀더 수와 유통 공급량.",
          srcSanctum:"최근 10 에포크의 $rkuSOL 실현 APY.",
          srcRaiku:"Raiku 공식 스테이킹 페이지 — 총 스테이킹된 SOL과 실시간 환율.",
          srcCompass:"검증자 프로필: 수수료, 가동 시간, 성능.",
          srcBrandName:"브랜드",
          srcBrand:"이 페이지의 색상과 서체는 Raiku 공식 브랜드 키트(Paper, Ink, Geist)를 따릅니다.",
          footerLeft:"독립 커뮤니티 대시보드입니다. Raiku와 제휴하지 않았습니다.",
          chartAria:"미국 달러 기준 $rkuSOL 총 잠긴 가치의 꺾은선 그래프",
          statScore:"총 홀더 점수",
          statScoreSub:"모든 홀더의 잔고일 합계 (1 $rkuSOL = 하루 1점), 온체인 공급 기록에서 산출. 실시간으로 증가합니다.",
          liveBadge:"실시간"
        },
        it: {
          snapBadge:"Istantanea · 25 nov 2026",
          footerSnap:"ISTANTANEA · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTRO DI STAKING",
          langLabel:"Lingua",
          kicker:"Raiku · Liquid staking su Solana",
          heroTitle:"Ogni SOL in staking con Raiku, in piena vista.",
          heroSub:"$rkuSOL è il token di liquid staking di Raiku. Questa pagina pubblica segue quanto SOL è in staking dietro di esso, quanto vale il pool, quanti portafogli lo detengono e come il totale si è mosso dal lancio — tutto da fonti pubbliche e verificabili.",
          statStaked:"Totale SOL in staking",
          heroFigSub:"In staking tramite il pool di validatori di Raiku e rappresentato da $rkuSOL — un token che continua a guadagnare restando liquido in tutto Solana DeFi.",
          statTvl:"Valore totale bloccato",
          statTvlSub:"Valore in dollari del pool di staking (DefiLlama).",
          statHolders:"Totale detentori",
          statHoldersSub:"Portafogli che detengono $rkuSOL (Phantom).",
          statSupply:"Offerta di $rkuSOL",
          statSupplySub:"Token in circolazione (Phantom).",
          statApy:"APY di staking",
          statApySub:"Rendimento realizzato nelle ultime 10 epoche (Sanctum).",
          statRate:"Tasso di cambio",
          statRateSub:"SOL per 1 $rkuSOL, implicito da stake ÷ offerta.",
          statPrice:"Prezzo di $rkuSOL",
          statPriceSub:"Implicito da TVL ÷ offerta (DefiLlama, Phantom).",
          chartTitle:"Progresso dello staking",
          chartTag:"TVL · USD · Giornaliero",
          chartIntro:"Il valore totale bloccato del pool, giorno dopo giorno, da quando DefiLlama ha iniziato a seguire Raiku Staked SOL il 19 settembre 2026.",
          range30:"Ultimi 30 giorni",
          rangeAll:"Dall'inizio",
          chg30Label:"Variazione a 30 giorni",
          chg7Label:"Variazione a 7 giorni",
          athNow:"Ora",
          athOf:"del massimo storico",
          athHigh:"Massimo storico",
          pointsTitle:"Punti dei detentori",
          pointsTag:"Farming · Stato",
          pointsStatusTitle:"Nessun programma punti ufficiale — per ora",
          pointsStatusBody:"A questa istantanea, Raiku non gestisce alcun programma pubblico di punti per i detentori di $rkuSOL, e nessun totale di punti è pubblicato ufficialmente. Ciò che i detentori guadagnano oggi è il rendimento: l'APY qui sopra, pagato tramite un tasso di cambio $rkuSOL crescente. Se Raiku annuncerà un programma punti, apparirà prima sui suoi canali ufficiali — tratta con cautela qualsiasi affermazione di punti non ufficiale.",
          trackerTitle:"Il tuo registro punti personale",
          trackerNote:"Fai farming di punti su piattaforme che premiano l'attività $rkuSOL? Tieni il conteggio qui. Le voci vivono solo finché questa pagina è aperta — nulla viene salvato o inviato da nessuna parte.",
          platformLabel:"Piattaforma",
          pointsLabel:"Punti",
          noteLabel:"Nota (opzionale)",
          addBtn:"Aggiungi voce",
          optOther:"Altro",
          emptyLog:"Ancora nessuna voce.",
          totalPoints:"Totale punti registrati",
          deleteLabel:"Elimina",
          aboutTitle:"Da dove viene il rendimento",
          aboutTag:"$rkuSOL · Guadagni",
          aboutIntro:"Un token di liquid staking convenzionale guadagna dai premi di inflazione e, al massimo, dal MEV. $rkuSOL aggiunge una terza fonte: i ricavi delle aste di coordinamento dello spazio blocco di Raiku.",
          earn1T:"Premi di staking",
          earn1B:"Il SOL in staking con il validatore Raiku guadagna i premi di inflazione della rete Solana. Il validatore applica 0% di commissione e 0% di commissione MEV, quindi i premi passano interamente agli staker.",
          earn2T:"MEV",
          earn2B:"Il valore massimo estraibile catturato dal validatore durante la produzione dei blocchi viene condiviso con il pool, sollevando nel tempo il tasso di cambio di $rkuSOL.",
          earn3T:"Ricavi dalle aste",
          earn3B:"Raiku vende spazio blocco garantito tramite aste Ahead-of-Time (AOT) e Just-in-Time (JIT) a società di trading che necessitano di inclusione certa. Quei ricavi di coordinamento tornano ai detentori di $rkuSOL — una prima per un LST Solana.",
          howTitle:"Fai staking in tre passi",
          howTag:"stake.raiku.com",
          step1:"Apri stake.raiku.com e collega un portafoglio Solana come Phantom o Solflare.",
          step2:"Inserisci la quantità di SOL e conferma. Ricevi $rkuSOL in cambio, al tasso di cambio del giorno.",
          step3:"Tieni $rkuSOL per guadagnare, usalo in tutto Solana DeFi o ritiralo in SOL in qualsiasi momento dalla stessa pagina.",
          stakeBtn:"Fai staking su stake.raiku.com",
          sourcesTitle:"Fonti",
          srcLlama:"Il TVL di oggi e l'intera storia giornaliera del TVL, incluso il massimo storico.",
          srcPhantom:"Numero di detentori e offerta circolante del mint $rkuSOL.",
          srcSanctum:"APY realizzato per $rkuSOL nelle ultime 10 epoche.",
          srcRaiku:"La pagina ufficiale di staking di Raiku — totale SOL in staking e tasso di cambio live.",
          srcCompass:"Profilo del validatore: commissione, uptime e prestazioni.",
          srcBrandName:"Marca",
          srcBrand:"I colori e i caratteri di questa pagina seguono il kit di marca ufficiale di Raiku: Paper, Ink e Geist.",
          footerLeft:"Una dashboard comunitaria indipendente. Non affiliata a Raiku.",
          chartAria:"Grafico a linee del valore totale bloccato di $rkuSOL in dollari statunitensi",
          statScore:"Punteggio totale dei detentori",
          statScoreSub:"I giorni-saldo di tutti i detentori combinati (1 $rkuSOL = 1 punto al giorno), dalla storia dell'offerta on-chain. Cresce live.",
          liveBadge:"Live"
        },
        fil: {
          snapBadge:"Snapshot · 25 Nob 2026",
          footerSnap:"SNAPSHOT · 25 NOB 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · LEDGER NG STAKING",
          langLabel:"Wika",
          kicker:"Raiku · Liquid staking sa Solana",
          heroTitle:"Bawat SOL na naka-stake sa Raiku, kitang-kita ng lahat.",
          heroSub:"Ang $rkuSOL ay liquid staking token ng Raiku. Sinusubaybayan ng pampublikong pahinang ito kung gaano karaming SOL ang naka-stake sa likod nito, magkano ang halaga ng pool, ilang wallet ang may hawak nito, at kung paano gumalaw ang kabuuan mula nang ilunsad — lahat mula sa pampubliko at nabeberipikang mga source.",
          statStaked:"Kabuuang naka-stake na SOL",
          heroFigSub:"Naka-stake sa pamamagitan ng validator pool ng Raiku at kinakatawan ng $rkuSOL — isang token na patuloy na kumikita habang nananatiling liquid sa buong Solana DeFi.",
          statTvl:"Kabuuang nakalock na halaga",
          statTvlSub:"Halaga sa dolyar ng stake pool (DefiLlama).",
          statHolders:"Kabuuang holder",
          statHoldersSub:"Mga wallet na may hawak na $rkuSOL (Phantom).",
          statSupply:"Supply ng $rkuSOL",
          statSupplySub:"Mga token na nasa sirkulasyon (Phantom).",
          statApy:"APY ng staking",
          statApySub:"Naabot na yield sa huling 10 epoch (Sanctum).",
          statRate:"Exchange rate",
          statRateSub:"SOL bawat 1 $rkuSOL, mula sa stake ÷ supply.",
          statPrice:"Presyo ng $rkuSOL",
          statPriceSub:"Mula sa TVL ÷ supply (DefiLlama, Phantom).",
          chartTitle:"Progreso ng staking",
          chartTag:"TVL · USD · Araw-araw",
          chartIntro:"Ang kabuuang nakalock na halaga ng pool, araw-araw, mula nang simulan ng DefiLlama na subaybayan ang Raiku Staked SOL noong 19 Setyembre 2026.",
          range30:"Huling 30 araw",
          rangeAll:"Lahat ng panahon",
          chg30Label:"Pagbabago sa 30 araw",
          chg7Label:"Pagbabago sa 7 araw",
          athNow:"Ngayon",
          athOf:"ng all-time high",
          athHigh:"All-time high",
          pointsTitle:"Mga puntos ng holder",
          pointsTag:"Farming · Katayuan",
          pointsStatusTitle:"Wala pang opisyal na programa ng puntos",
          pointsStatusBody:"Sa snapshot na ito, walang pampublikong programa ng puntos ang Raiku para sa mga holder ng $rkuSOL, at walang kabuuang puntos na opisyal na inilalathala saanman. Ang kinikita ng mga holder ngayon ay yield: ang APY sa itaas, na binabayaran sa pamamagitan ng tumataas na exchange rate ng $rkuSOL. Kung mag-anunsyo ang Raiku ng programa ng puntos, lilitaw ito muna sa opisyal na mga channel ng Raiku — mag-ingat sa anumang hindi opisyal na claim ng puntos.",
          trackerTitle:"Ang sarili mong log ng puntos",
          trackerNote:"Nagfa-farm ka ba ng puntos sa mga platform na nagbibigay-gantimpala sa aktibidad ng $rkuSOL? Magtago ng tumatakbong tally dito. Ang mga entry ay nabubuhay lamang habang bukas ang pahinang ito — walang sine-save o ipinapadala kahit saan.",
          platformLabel:"Platform",
          pointsLabel:"Puntos",
          noteLabel:"Tala (opsyonal)",
          addBtn:"Magdagdag ng entry",
          optOther:"Iba pa",
          emptyLog:"Wala pang entry.",
          totalPoints:"Kabuuang na-log na puntos",
          deleteLabel:"Tanggalin",
          aboutTitle:"Saan nanggagaling ang yield",
          aboutTag:"$rkuSOL · Kita",
          aboutIntro:"Ang karaniwang liquid staking token ay kumikita mula sa inflation rewards at, sa pinakamaganda, MEV. Nagdadagdag ang $rkuSOL ng ikatlong source sa ibabaw: ang kita mula sa mga auction ng koordinasyon ng blockspace ng Raiku.",
          earn1T:"Mga gantimpala sa staking",
          earn1B:"Ang SOL na naka-stake sa validator ng Raiku ay kumikita ng inflation rewards ng Solana network. Ang validator ay naniningil ng 0% komisyon at 0% MEV komisyon, kaya ang mga gantimpala ay buong napupunta sa mga staker.",
          earn2T:"MEV",
          earn2B:"Ang maximal extractable value na nakukuha ng validator habang gumagawa ng mga block ay ibinabahagi sa pool, na nagpapataas sa exchange rate ng $rkuSOL sa paglipas ng panahon.",
          earn3T:"Kita mula sa auction",
          earn3B:"Nagbebenta ang Raiku ng garantisadong blockspace sa pamamagitan ng Ahead-of-Time (AOT) at Just-in-Time (JIT) na mga auction sa mga trading firm na nangangailangan ng tiyak na pagsasama. Ang kitang iyon sa koordinasyon ay bumabalik sa mga holder ng $rkuSOL — una para sa isang Solana LST.",
          howTitle:"Mag-stake sa tatlong hakbang",
          howTag:"stake.raiku.com",
          step1:"Buksan ang stake.raiku.com at ikonekta ang isang Solana wallet tulad ng Phantom o Solflare.",
          step2:"Ilagay ang halaga ng SOL na i-stake at kumpirmahin. Makakatanggap ka ng $rkuSOL kapalit, sa exchange rate ng araw.",
          step3:"Hawakan ang $rkuSOL para kumita, gamitin ito sa buong Solana DeFi, o i-unstake pabalik sa SOL anumang oras mula sa parehong pahina.",
          stakeBtn:"Mag-stake sa stake.raiku.com",
          sourcesTitle:"Mga source",
          srcLlama:"TVL ngayon at ang buong araw-araw na kasaysayan ng TVL, kasama ang all-time high.",
          srcPhantom:"Bilang ng holder at circulating supply ng $rkuSOL mint.",
          srcSanctum:"Naabot na APY para sa $rkuSOL sa huling 10 epoch.",
          srcRaiku:"Ang opisyal na pahina ng staking ng Raiku — kabuuang naka-stake na SOL at ang live na exchange rate.",
          srcCompass:"Profile ng validator: komisyon, uptime at performance.",
          srcBrandName:"Brand",
          srcBrand:"Ang mga kulay at type ng pahinang ito ay sumusunod sa opisyal na brand kit ng Raiku: Paper, Ink at Geist.",
          footerLeft:"Isang independiyenteng community dashboard. Hindi kaanib ng Raiku.",
          chartAria:"Line chart ng kabuuang nakalock na halaga ng $rkuSOL sa dolyar ng US",
          statScore:"Kabuuang score ng mga holder",
          statScoreSub:"Pinagsamang balance-days ng lahat ng holder (1 $rkuSOL = 1 punto bawat araw), mula sa on-chain supply history. Lumalaki nang live.",
          liveBadge:"Live"
        },
        ms: {
          snapBadge:"Snapshot · 25 Nov 2026",
          footerSnap:"SNAPSHOT · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · LEJAR STAKING",
          langLabel:"Bahasa",
          kicker:"Raiku · Liquid staking di Solana",
          heroTitle:"Semua SOL yang distake dengan Raiku, terbuka untuk semua.",
          heroSub:"$rkuSOL ialah token liquid staking Raiku. Halaman awam ini menjejaki berapa banyak SOL yang distake di belakangnya, nilai pool, berapa dompet yang memegangnya, dan bagaimana jumlahnya bergerak sejak pelancaran — semuanya daripada sumber awam yang boleh disahkan.",
          statStaked:"Jumlah SOL distake",
          heroFigSub:"Distake melalui pool validator Raiku dan diwakili oleh $rkuSOL — token yang terus memperoleh hasil sambil kekal cair di seluruh Solana DeFi.",
          statTvl:"Jumlah nilai terkunci",
          statTvlSub:"Nilai dolar AS bagi pool stake (DefiLlama).",
          statHolders:"Jumlah pemegang",
          statHoldersSub:"Dompet yang memegang $rkuSOL (Phantom).",
          statSupply:"Bekalan $rkuSOL",
          statSupplySub:"Token dalam edaran (Phantom).",
          statApy:"APY staking",
          statApySub:"Hasil direalisasikan dalam 10 epoch terakhir (Sanctum).",
          statRate:"Kadar pertukaran",
          statRateSub:"SOL bagi 1 $rkuSOL, tersirat daripada stake ÷ bekalan.",
          statPrice:"Harga $rkuSOL",
          statPriceSub:"Tersirat daripada TVL ÷ bekalan (DefiLlama, Phantom).",
          chartTitle:"Kemajuan staking",
          chartTag:"TVL · USD · Harian",
          chartIntro:"Jumlah nilai terkunci pool, hari demi hari, sejak DefiLlama mula menjejaki Raiku Staked SOL pada 19 September 2026.",
          range30:"30 hari lepas",
          rangeAll:"Sepanjang masa",
          chg30Label:"Perubahan 30 hari",
          chg7Label:"Perubahan 7 hari",
          athNow:"Kini",
          athOf:"daripada paras tertinggi sepanjang masa",
          athHigh:"Paras tertinggi sepanjang masa",
          pointsTitle:"Mata pemegang",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Tiada program mata rasmi — lagi",
          pointsStatusBody:"Setakat snapshot ini, Raiku tidak menjalankan sebarang program mata awam untuk pemegang $rkuSOL, dan tiada jumlah mata diterbitkan di mana-mana secara rasmi. Apa yang diperoleh pemegang hari ini ialah hasil: APY di atas, dibayar melalui kadar pertukaran $rkuSOL yang meningkat. Jika Raiku mengumumkan program mata, ia akan muncul di saluran rasmi Raiku dahulu — layan sebarang dakwaan mata tidak rasmi dengan berhati-hati.",
          trackerTitle:"Log mata anda sendiri",
          trackerNote:"Farming mata di platform yang memberi ganjaran aktiviti $rkuSOL? Simpan kiraan berjalan di sini. Entri hanya hidup semasa halaman ini dibuka — tiada apa disimpan atau dihantar ke mana-mana.",
          platformLabel:"Platform",
          pointsLabel:"Mata",
          noteLabel:"Nota (pilihan)",
          addBtn:"Tambah entri",
          optOther:"Lain-lain",
          emptyLog:"Belum ada entri.",
          totalPoints:"Jumlah mata dilog",
          deleteLabel:"Padam",
          aboutTitle:"Dari mana hasil datang",
          aboutTag:"$rkuSOL · Pendapatan",
          aboutIntro:"Token liquid staking konvensional memperoleh daripada ganjaran inflasi dan, paling baik, MEV. $rkuSOL menyusun sumber ketiga di atasnya: pendapatan lelongan penyelarasan ruang blok Raiku.",
          earn1T:"Ganjaran staking",
          earn1B:"SOL yang distake dengan validator Raiku memperoleh ganjaran inflasi rangkaian Solana. Validator mengenakan komisen 0% dan komisen MEV 0%, jadi ganjaran diserahkan sepenuhnya kepada staker.",
          earn2T:"MEV",
          earn2B:"Nilai boleh ekstrak maksimum yang ditangkap validator semasa menghasilkan blok dikongsi dengan pool, menaikkan kadar pertukaran $rkuSOL dari semasa ke semasa.",
          earn3T:"Pendapatan lelongan",
          earn3B:"Raiku menjual ruang blok terjamin melalui lelongan Ahead-of-Time (AOT) dan Just-in-Time (JIT) kepada firma dagangan yang memerlukan kemasukan pasti. Pendapatan penyelarasan itu mengalir kembali kepada pemegang $rkuSOL — yang pertama untuk LST Solana.",
          howTitle:"Stake dalam tiga langkah",
          howTag:"stake.raiku.com",
          step1:"Buka stake.raiku.com dan sambungkan dompet Solana seperti Phantom atau Solflare.",
          step2:"Masukkan jumlah SOL untuk distake dan sahkan. Anda menerima $rkuSOL sebagai balasan, pada kadar pertukaran hari itu.",
          step3:"Pegang $rkuSOL untuk memperoleh, gunakannya di seluruh Solana DeFi, atau unstake kembali kepada SOL pada bila-bila masa dari halaman yang sama.",
          stakeBtn:"Stake di stake.raiku.com",
          sourcesTitle:"Sumber",
          srcLlama:"TVL hari ini dan sejarah TVL harian penuh, termasuk paras tertinggi sepanjang masa.",
          srcPhantom:"Bilangan pemegang dan bekalan beredar mint $rkuSOL.",
          srcSanctum:"APY direalisasikan untuk $rkuSOL dalam 10 epoch terakhir.",
          srcRaiku:"Halaman staking rasmi Raiku — jumlah SOL distake dan kadar pertukaran langsung.",
          srcCompass:"Profil validator: komisen, masa beroperasi dan prestasi.",
          srcBrandName:"Jenama",
          srcBrand:"Warna dan taip halaman ini mengikuti kit jenama rasmi Raiku: Paper, Ink dan Geist.",
          footerLeft:"Papan pemuka komuniti bebas. Tidak bergabung dengan Raiku.",
          chartAria:"Carta garis jumlah nilai terkunci $rkuSOL dalam dolar AS",
          statScore:"Jumlah skor pemegang",
          statScoreSub:"Hari-baki semua pemegang digabungkan (1 $rkuSOL = 1 mata sehari), daripada sejarah bekalan on-chain. Bertambah secara langsung.",
          liveBadge:"Langsung",
        },
        jv: {
          snapBadge:"Cuplikan · 25 Nov 2026",
          footerSnap:"CUPLIKAN · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · CATETAN STAKING",
          langLabel:"Basa",
          kicker:"Raiku · Liquid staking ing Solana",
          heroTitle:"Kabeh SOL sing distake ing Raiku, kabukak kanggo kabeh.",
          heroSub:"$rkuSOL iku token liquid staking saka Raiku. Kaca umum iki nglacak pira SOL sing distake ing mburine, pira regane pool, pira dompet sing nyekel, lan kepiye totale obah wiwit diluncurake — kabeh saka sumber umum sing bisa diverifikasi.",
          statStaked:"Total SOL distake",
          heroFigSub:"Distake liwat pool validator Raiku lan diwakili $rkuSOL — token sing terus ngasilake nalika tetep cair ing kabeh Solana DeFi.",
          statTvl:"Total nilai kakunci",
          statTvlSub:"Nilai dolar AS saka pool stake (DefiLlama).",
          statHolders:"Total sing nyekel",
          statHoldersSub:"Dompet sing nyekel $rkuSOL (Phantom).",
          statSupply:"Suplai $rkuSOL",
          statSupplySub:"Token sing beredar (Phantom).",
          statApy:"APY staking",
          statApySub:"Hasil sing direalisasikake ing 10 epoch pungkasan (Sanctum).",
          statRate:"Kurs tukar",
          statRateSub:"SOL saben 1 $rkuSOL, saka stake ÷ suplai.",
          statPrice:"Rega $rkuSOL",
          statPriceSub:"Saka TVL ÷ suplai (DefiLlama, Phantom).",
          chartTitle:"Kemajuan staking",
          chartTag:"TVL · USD · Saben dina",
          chartIntro:"Total nilai kakunci pool, dina mbaka dina, wiwit DefiLlama miwiti nglacak Raiku Staked SOL tanggal 19 September 2026.",
          range30:"30 dina pungkasan",
          rangeAll:"Kabeh wektu",
          chg30Label:"Owah-owahan 30 dina",
          chg7Label:"Owah-owahan 7 dina",
          athNow:"Saiki",
          athOf:"saka sing paling dhuwur salawase",
          athHigh:"Sing paling dhuwur salawase",
          pointsTitle:"Poin sing nyekel",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Durung ana program poin resmi",
          pointsStatusBody:"Ing cuplikan iki, Raiku ora nglakokake program poin umum kanggo sing nyekel $rkuSOL, lan ora ana total poin sing diterbitake resmi ing ngendi wae. Sing dipikolehi sing nyekel saiki yaiku hasil: APY ing dhuwur, dibayar liwat kurs tukar $rkuSOL sing mundhak. Yen Raiku ngumumake program poin, bakal muncul dhisik ing saluran resmi Raiku — ati-ati karo pratelan poin sing ora resmi.",
          trackerTitle:"Catetan poinmu dhewe",
          trackerNote:"Farming poin ing platform sing menehi ganjaran aktivitas $rkuSOL? Simpen etungan ing kene. Entri mung urip nalika kaca iki kabukak — ora ana sing disimpen utawa dikirim menyang ngendi wae.",
          platformLabel:"Platform",
          pointsLabel:"Poin",
          noteLabel:"Catetan (opsional)",
          addBtn:"Tambah entri",
          optOther:"Liyane",
          emptyLog:"Durung ana entri.",
          totalPoints:"Total poin kacatet",
          deleteLabel:"Busak",
          aboutTitle:"Hasil asale saka ngendi",
          aboutTag:"$rkuSOL · Penghasilan",
          aboutIntro:"Token liquid staking konvensional ngasilake saka ganjaran inflasi lan, paling apik, MEV. $rkuSOL numpuk sumber katelu ing dhuwure: penghasilan lelang koordinasi blockspace Raiku.",
          earn1T:"Ganjaran staking",
          earn1B:"SOL sing distake ing validator Raiku ngasilake ganjaran inflasi jaringan Solana. Validator njupuk komisi 0% lan komisi MEV 0%, dadi ganjaran diterusake kanthi wutuh marang staker.",
          earn2T:"MEV",
          earn2B:"Nilai maksimal sing bisa dijupuk validator nalika ngasilake blok dibagi karo pool, ngunggahake kurs tukar $rkuSOL suwe-suwe.",
          earn3T:"Penghasilan lelang",
          earn3B:"Raiku ngedol blockspace sing dijamin liwat lelang Ahead-of-Time (AOT) lan Just-in-Time (JIT) marang perusahaan dagang sing butuh kepastian mlebu. Penghasilan koordinasi kuwi mili bali marang sing nyekel $rkuSOL — sing pertama kanggo LST Solana.",
          howTitle:"Stake ing telung langkah",
          howTag:"stake.raiku.com",
          step1:"Bukak stake.raiku.com lan sambungake dompet Solana kaya Phantom utawa Solflare.",
          step2:"Lebokake jumlah SOL sing arep distake lan konfirmasi. Kowe nampa $rkuSOL minangka ijol, kanthi kurs dina kuwi.",
          step3:"Cekel $rkuSOL kanggo ngasilake, gunakake ing kabeh Solana DeFi, utawa unstake bali menyang SOL kapan wae saka kaca sing padha.",
          stakeBtn:"Stake ing stake.raiku.com",
          sourcesTitle:"Sumber",
          srcLlama:"TVL dina iki lan sejarah TVL saben dina kanthi wutuh, kalebu sing paling dhuwur salawase.",
          srcPhantom:"Jumlah sing nyekel lan suplai beredar mint $rkuSOL.",
          srcSanctum:"APY sing direalisasikake kanggo $rkuSOL ing 10 epoch pungkasan.",
          srcRaiku:"Kaca staking resmi Raiku — total SOL distake lan kurs tukar langsung.",
          srcCompass:"Profil validator: komisi, uptime lan kinerja.",
          srcBrandName:"Merek",
          srcBrand:"Werna lan tipografi kaca iki ngetutake kit merek resmi Raiku: Paper, Ink lan Geist.",
          footerLeft:"Dashboard komunitas sing mandiri. Ora afiliasi karo Raiku.",
          chartAria:"Grafik garis total nilai kakunci $rkuSOL ing dolar AS",
          statScore:"Total skor sing nyekel",
          statScoreSub:"Saldo-dina kabeh sing nyekel digabung (1 $rkuSOL = 1 poin saben dina), saka sejarah suplai on-chain. Mundhak langsung.",
          liveBadge:"Langsung",
        },
        su: {
          snapBadge:"Cuplikan · 25 Nov 2026",
          footerSnap:"CUPLIKAN · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · CATETAN STAKING",
          langLabel:"Basa",
          kicker:"Raiku · Liquid staking di Solana",
          heroTitle:"Sadayana SOL anu distake di Raiku, kabuka pikeun sadayana.",
          heroSub:"$rkuSOL nyaéta token liquid staking ti Raiku. Kaca umum ieu ngalacak sabaraha SOL anu distake di tukangeunana, sabaraha nilai pool, sabaraha dompét anu nyekel, jeung kumaha totalna gerak ti saprak diluncurkeun — sadayana ti sumber umum anu bisa diverifikasi.",
          statStaked:"Total SOL distake",
          heroFigSub:"Distake ngaliwatan pool validator Raiku jeung diwakilan ku $rkuSOL — token anu terus ngahasilkeun bari tetep cair di sakuliah Solana DeFi.",
          statTvl:"Total nilai kakonci",
          statTvlSub:"Nilai dolar AS tina pool stake (DefiLlama).",
          statHolders:"Total nu nyekel",
          statHoldersSub:"Dompét anu nyekel $rkuSOL (Phantom).",
          statSupply:"Suplai $rkuSOL",
          statSupplySub:"Token anu beredar (Phantom).",
          statApy:"APY staking",
          statApySub:"Hasil anu direalisasikeun dina 10 epoch pamungkas (Sanctum).",
          statRate:"Kurs tukeur",
          statRateSub:"SOL pikeun 1 $rkuSOL, tina stake ÷ suplai.",
          statPrice:"Harga $rkuSOL",
          statPriceSub:"Tina TVL ÷ suplai (DefiLlama, Phantom).",
          chartTitle:"Kamajuan staking",
          chartTag:"TVL · USD · Sapopoé",
          chartIntro:"Total nilai kakonci pool, poé ka poé, ti saprak DefiLlama mimiti ngalacak Raiku Staked SOL tanggal 19 Séptémber 2026.",
          range30:"30 poé pamungkas",
          rangeAll:"Sapanjang waktu",
          chg30Label:"Parobahan 30 poé",
          chg7Label:"Parobahan 7 poé",
          athNow:"Ayeuna",
          athOf:"tina nu pangluhurna sapanjang waktu",
          athHigh:"Nu pangluhurna sapanjang waktu",
          pointsTitle:"Poin nu nyekel",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Can aya program poin resmi",
          pointsStatusBody:"Dina cuplikan ieu, Raiku teu ngajalankeun program poin umum pikeun nu nyekel $rkuSOL, jeung teu aya total poin anu diterbitkeun resmi di mana waé. Anu dimeunangkeun ku nu nyekel ayeuna nyaéta hasil: APY di luhur, dibayar ngaliwatan kurs tukeur $rkuSOL anu naék. Lamun Raiku ngumumkeun program poin, bakal muncul heula di saluran resmi Raiku — ati-ati kana klaim poin anu teu resmi.",
          trackerTitle:"Catetan poin anjeun sorangan",
          trackerNote:"Farming poin di platform anu méré ganjaran pikeun aktivitas $rkuSOL? Simpen itungan di dieu. Entri ngan hirup salila kaca ieu kabuka — teu aya anu disimpen atawa dikirim ka mana waé.",
          platformLabel:"Platform",
          pointsLabel:"Poin",
          noteLabel:"Catetan (opsional)",
          addBtn:"Tambah entri",
          optOther:"Séjénna",
          emptyLog:"Can aya entri.",
          totalPoints:"Total poin kacatet",
          deleteLabel:"Hapus",
          aboutTitle:"Hasil asalna ti mana",
          aboutTag:"$rkuSOL · Panghasilan",
          aboutIntro:"Token liquid staking konvensional ngahasilkeun tina ganjaran inflasi jeung, panghadéna, MEV. $rkuSOL nambahan sumber katilu di luhurna: panghasilan lelang koordinasi blockspace Raiku.",
          earn1T:"Ganjaran staking",
          earn1B:"SOL anu distake di validator Raiku ngahasilkeun ganjaran inflasi jaringan Solana. Validator nyokot komisi 0% jeung komisi MEV 0%, jadi ganjaran diteruskeun sacara gembleng ka staker.",
          earn2T:"MEV",
          earn2B:"Nilai maksimal anu bisa dicokot ku validator nalika ngahasilkeun blok dibagikeun ka pool, naékkeun kurs tukeur $rkuSOL kana waktu.",
          earn3T:"Panghasilan lelang",
          earn3B:"Raiku ngajual blockspace anu dijamin ngaliwatan lelang Ahead-of-Time (AOT) jeung Just-in-Time (JIT) ka pausahaan dagang anu butuh kapastian asup. Panghasilan koordinasi éta ngalir balik ka nu nyekel $rkuSOL — anu munggaran pikeun LST Solana.",
          howTitle:"Stake dina tilu léngkah",
          howTag:"stake.raiku.com",
          step1:"Buka stake.raiku.com jeung sambungkeun dompét Solana saperti Phantom atawa Solflare.",
          step2:"Asupkeun jumlah SOL anu rék distake jeung konfirmasi. Anjeun nampa $rkuSOL salaku tukeur, kalawan kurs poé éta.",
          step3:"Cekel $rkuSOL pikeun ngahasilkeun, paké di sakuliah Solana DeFi, atawa unstake balik ka SOL iraha waé tina kaca anu sarua.",
          stakeBtn:"Stake di stake.raiku.com",
          sourcesTitle:"Sumber",
          srcLlama:"TVL poé ieu jeung sajarah TVL sapopoé sacara gembleng, kaasup nu pangluhurna sapanjang waktu.",
          srcPhantom:"Jumlah nu nyekel jeung suplai beredar mint $rkuSOL.",
          srcSanctum:"APY anu direalisasikeun pikeun $rkuSOL dina 10 epoch pamungkas.",
          srcRaiku:"Kaca staking resmi Raiku — total SOL distake jeung kurs tukeur langsung.",
          srcCompass:"Profil validator: komisi, uptime jeung kinerja.",
          srcBrandName:"Merek",
          srcBrand:"Warna jeung tipografi kaca ieu nuturkeun kit merek resmi Raiku: Paper, Ink jeung Geist.",
          footerLeft:"Dashboard komunitas anu mandiri. Teu afiliasi jeung Raiku.",
          chartAria:"Grafik garis total nilai kakonci $rkuSOL dina dolar AS",
          statScore:"Total skor nu nyekel",
          statScoreSub:"Saldo-poé sadayana nu nyekel digabungkeun (1 $rkuSOL = 1 poin sapopoé), tina sajarah suplai on-chain. Naék langsung.",
          liveBadge:"Langsung",
        },
        pa: {
          snapBadge:"ਸਨੈਪਸ਼ਾਟ · 25 ਨਵੰ 2026",
          footerSnap:"ਸਨੈਪਸ਼ਾਟ · 25 ਨਵੰ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ਸਟੇਕਿੰਗ ਲੇਜਰ",
          langLabel:"ਭਾਸ਼ਾ",
          kicker:"Raiku · Solana 'ਤੇ ਲਿਕਵਿਡ ਸਟੇਕਿੰਗ",
          heroTitle:"Raiku ਨਾਲ ਸਟੇਕ ਕੀਤਾ ਹਰ SOL, ਸਭ ਦੇ ਸਾਹਮਣੇ।",
          heroSub:"$rkuSOL Raiku ਦਾ ਲਿਕਵਿਡ ਸਟੇਕਿੰਗ ਟੋਕਨ ਹੈ। ਇਹ ਜਨਤਕ ਪੰਨਾ ਟ੍ਰੈਕ ਕਰਦਾ ਹੈ ਕਿ ਇਸ ਦੇ ਪਿੱਛੇ ਕਿੰਨਾ SOL ਸਟੇਕ ਹੈ, ਪੂਲ ਦੀ ਕੀਮਤ ਕਿੰਨੀ ਹੈ, ਕਿੰਨੇ ਵਾਲਿਟ ਇਸ ਨੂੰ ਰੱਖਦੇ ਹਨ, ਅਤੇ ਲਾਂਚ ਤੋਂ ਬਾਅਦ ਕੁੱਲ ਕਿਵੇਂ ਹਿਲਿਆ — ਸਭ ਜਨਤਕ, ਜਾਂਚਯੋਗ ਸਰੋਤਾਂ ਤੋਂ।",
          statStaked:"ਕੁੱਲ ਸਟੇਕ SOL",
          heroFigSub:"Raiku ਦੇ ਵੈਲੀਡੇਟਰ ਪੂਲ ਰਾਹੀਂ ਸਟੇਕ ਕੀਤਾ ਅਤੇ $rkuSOL ਨਾਲ ਦਰਸਾਇਆ ਗਿਆ — ਇੱਕ ਟੋਕਨ ਜੋ Solana DeFi ਵਿੱਚ ਲਿਕਵਿਡ ਰਹਿੰਦੇ ਹੋਏ ਕਮਾਉਂਦਾ ਰਹਿੰਦਾ ਹੈ।",
          statTvl:"ਕੁੱਲ ਲੌਕ ਮੁੱਲ",
          statTvlSub:"ਸਟੇਕ ਪੂਲ ਦਾ ਅਮਰੀਕੀ ਡਾਲਰ ਮੁੱਲ (DefiLlama)।",
          statHolders:"ਕੁੱਲ ਧਾਰਕ",
          statHoldersSub:"$rkuSOL ਰੱਖਣ ਵਾਲੇ ਵਾਲਿਟ (Phantom)।",
          statSupply:"$rkuSOL ਸਪਲਾਈ",
          statSupplySub:"ਚਲਣ ਵਿੱਚ ਟੋਕਨ (Phantom)।",
          statApy:"ਸਟੇਕਿੰਗ APY",
          statApySub:"ਪਿਛਲੇ 10 ਯੁੱਗਾਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਝਾੜ (Sanctum)।",
          statRate:"ਵਟਾਂਦਰਾ ਦਰ",
          statRateSub:"1 $rkuSOL ਲਈ SOL, ਸਟੇਕ ÷ ਸਪਲਾਈ ਤੋਂ।",
          statPrice:"$rkuSOL ਕੀਮਤ",
          statPriceSub:"TVL ÷ ਸਪਲਾਈ ਤੋਂ (DefiLlama, Phantom)।",
          chartTitle:"ਸਟੇਕਿੰਗ ਤਰੱਕੀ",
          chartTag:"TVL · USD · ਰੋਜ਼ਾਨਾ",
          chartIntro:"ਪੂਲ ਦਾ ਕੁੱਲ ਲੌਕ ਮੁੱਲ, ਦਿਨ-ਬ-ਦਿਨ, ਜਦੋਂ ਤੋਂ DefiLlama ਨੇ 19 ਸਤੰਬਰ 2026 ਨੂੰ Raiku Staked SOL ਟ੍ਰੈਕ ਕਰਨਾ ਸ਼ੁਰੂ ਕੀਤਾ।",
          range30:"ਪਿਛਲੇ 30 ਦਿਨ",
          rangeAll:"ਸਾਰਾ ਸਮਾਂ",
          chg30Label:"30-ਦਿਨ ਬਦਲਾਅ",
          chg7Label:"7-ਦਿਨ ਬਦਲਾਅ",
          athNow:"ਹੁਣ",
          athOf:"ਸਭ ਤੋਂ ਉੱਚੇ ਦਾ",
          athHigh:"ਸਭ ਤੋਂ ਉੱਚਾ",
          pointsTitle:"ਧਾਰਕ ਪੁਆਇੰਟ",
          pointsTag:"ਫਾਰਮਿੰਗ · ਸਥਿਤੀ",
          pointsStatusTitle:"ਅਜੇ ਕੋਈ ਅਧਿਕਾਰਤ ਪੁਆਇੰਟ ਪ੍ਰੋਗਰਾਮ ਨਹੀਂ",
          pointsStatusBody:"ਇਸ ਸਨੈਪਸ਼ਾਟ ਤੱਕ, Raiku $rkuSOL ਧਾਰਕਾਂ ਲਈ ਕੋਈ ਜਨਤਕ ਪੁਆਇੰਟ ਪ੍ਰੋਗਰਾਮ ਨਹੀਂ ਚਲਾਉਂਦਾ, ਅਤੇ ਕੋਈ ਪੁਆਇੰਟ ਕੁੱਲ ਅਧਿਕਾਰਤ ਤੌਰ 'ਤੇ ਕਿਤੇ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ ਹੁੰਦਾ। ਧਾਰਕ ਅੱਜ ਜੋ ਕਮਾਉਂਦੇ ਹਨ ਉਹ ਝਾੜ ਹੈ: ਉੱਪਰ ਵਾਲਾ APY, ਜੋ ਵਧਦੀ $rkuSOL ਵਟਾਂਦਰਾ ਦਰ ਰਾਹੀਂ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਜੇ Raiku ਪੁਆਇੰਟ ਪ੍ਰੋਗਰਾਮ ਦਾ ਐਲਾਨ ਕਰਦਾ ਹੈ, ਤਾਂ ਇਹ ਪਹਿਲਾਂ Raiku ਦੇ ਅਧਿਕਾਰਤ ਚੈਨਲਾਂ 'ਤੇ ਆਵੇਗਾ — ਕਿਸੇ ਵੀ ਗੈਰ-ਅਧਿਕਾਰਤ ਪੁਆਇੰਟ ਦਾਅਵੇ ਨੂੰ ਸਾਵਧਾਨੀ ਨਾਲ ਵੇਖੋ।",
          trackerTitle:"ਤੁਹਾਡਾ ਆਪਣਾ ਪੁਆਇੰਟ ਲੌਗ",
          trackerNote:"ਉਨ੍ਹਾਂ ਪਲੇਟਫਾਰਮਾਂ 'ਤੇ ਪੁਆਇੰਟ ਫਾਰਮ ਕਰ ਰਹੇ ਹੋ ਜੋ $rkuSOL ਗਤੀਵਿਧੀ ਨੂੰ ਇਨਾਮ ਦਿੰਦੇ ਹਨ? ਇੱਥੇ ਚੱਲਦਾ ਹਿਸਾਬ ਰੱਖੋ। ਐਂਟਰੀਆਂ ਸਿਰਫ਼ ਇਸ ਪੰਨੇ ਦੇ ਖੁੱਲ੍ਹੇ ਰਹਿਣ ਤੱਕ ਰਹਿੰਦੀਆਂ ਹਨ — ਕੁਝ ਵੀ ਸੰਭਾਲਿਆ ਜਾਂ ਕਿਤੇ ਭੇਜਿਆ ਨਹੀਂ ਜਾਂਦਾ।",
          platformLabel:"ਪਲੇਟਫਾਰਮ",
          pointsLabel:"ਪੁਆਇੰਟ",
          noteLabel:"ਨੋਟ (ਵਿਕਲਪਿਕ)",
          addBtn:"ਐਂਟਰੀ ਜੋੜੋ",
          optOther:"ਹੋਰ",
          emptyLog:"ਅਜੇ ਕੋਈ ਐਂਟਰੀ ਨਹੀਂ।",
          totalPoints:"ਕੁੱਲ ਲੌਗ ਪੁਆਇੰਟ",
          deleteLabel:"ਮਿਟਾਓ",
          aboutTitle:"ਝਾੜ ਕਿੱਥੋਂ ਆਉਂਦਾ ਹੈ",
          aboutTag:"$rkuSOL · ਕਮਾਈ",
          aboutIntro:"ਇੱਕ ਰਵਾਇਤੀ ਲਿਕਵਿਡ ਸਟੇਕਿੰਗ ਟੋਕਨ ਮਹਿੰਗਾਈ ਇਨਾਮਾਂ ਅਤੇ ਵੱਧ ਤੋਂ ਵੱਧ MEV ਤੋਂ ਕਮਾਉਂਦਾ ਹੈ। $rkuSOL ਇਸ ਦੇ ਉੱਪਰ ਤੀਜਾ ਸਰੋਤ ਜੋੜਦਾ ਹੈ: Raiku ਦੀਆਂ ਬਲਾਕਸਪੇਸ ਤਾਲਮੇਲ ਨੀਲਾਮੀਆਂ ਦੀ ਆਮਦਨ।",
          earn1T:"ਸਟੇਕਿੰਗ ਇਨਾਮ",
          earn1B:"Raiku ਦੇ ਵੈਲੀਡੇਟਰ ਨਾਲ ਸਟੇਕ ਕੀਤਾ SOL Solana ਨੈੱਟਵਰਕ ਦੇ ਮਹਿੰਗਾਈ ਇਨਾਮ ਕਮਾਉਂਦਾ ਹੈ। ਵੈਲੀਡੇਟਰ 0% ਕਮਿਸ਼ਨ ਅਤੇ 0% MEV ਕਮਿਸ਼ਨ ਲੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਨਾਮ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਟੇਕਰਾਂ ਨੂੰ ਮਿਲਦੇ ਹਨ।",
          earn2T:"MEV",
          earn2B:"ਬਲਾਕ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵੈਲੀਡੇਟਰ ਜੋ ਵੱਧ ਤੋਂ ਵੱਧ ਕੱਢਣਯੋਗ ਮੁੱਲ ਫੜਦਾ ਹੈ, ਉਹ ਪੂਲ ਨਾਲ ਸਾਂਝਾ ਹੁੰਦਾ ਹੈ, ਜੋ ਸਮੇਂ ਨਾਲ $rkuSOL ਵਟਾਂਦਰਾ ਦਰ ਵਧਾਉਂਦਾ ਹੈ।",
          earn3T:"ਨੀਲਾਮੀ ਆਮਦਨ",
          earn3B:"Raiku Ahead-of-Time (AOT) ਅਤੇ Just-in-Time (JIT) ਨੀਲਾਮੀਆਂ ਰਾਹੀਂ ਗਾਰੰਟੀਸ਼ੁਦਾ ਬਲਾਕਸਪੇਸ ਉਨ੍ਹਾਂ ਟ੍ਰੇਡਿੰਗ ਫਰਮਾਂ ਨੂੰ ਵੇਚਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਪੱਕੀ ਸ਼ਮੂਲੀਅਤ ਚਾਹੀਦੀ ਹੈ। ਉਹ ਤਾਲਮੇਲ ਆਮਦਨ $rkuSOL ਧਾਰਕਾਂ ਨੂੰ ਵਾਪਸ ਜਾਂਦੀ ਹੈ — Solana LST ਲਈ ਪਹਿਲੀ ਵਾਰ।",
          howTitle:"ਤਿੰਨ ਕਦਮਾਂ ਵਿੱਚ ਸਟੇਕ ਕਰੋ",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com ਖੋਲ੍ਹੋ ਅਤੇ Phantom ਜਾਂ Solflare ਵਰਗਾ Solana ਵਾਲਿਟ ਜੋੜੋ।",
          step2:"ਸਟੇਕ ਕਰਨ ਲਈ SOL ਦੀ ਮਾਤਰਾ ਪਾਓ ਅਤੇ ਪੁਸ਼ਟੀ ਕਰੋ। ਬਦਲੇ ਵਿੱਚ ਤੁਹਾਨੂੰ ਉਸ ਦਿਨ ਦੀ ਵਟਾਂਦਰਾ ਦਰ 'ਤੇ $rkuSOL ਮਿਲਦਾ ਹੈ।",
          step3:"ਕਮਾਉਣ ਲਈ $rkuSOL ਰੱਖੋ, Solana DeFi ਵਿੱਚ ਵਰਤੋ, ਜਾਂ ਉਸੇ ਪੰਨੇ ਤੋਂ ਕਿਸੇ ਵੀ ਸਮੇਂ SOL ਵਿੱਚ ਅਨਸਟੇਕ ਕਰੋ।",
          stakeBtn:"stake.raiku.com 'ਤੇ ਸਟੇਕ ਕਰੋ",
          sourcesTitle:"ਸਰੋਤ",
          srcLlama:"ਅੱਜ ਦਾ TVL ਅਤੇ ਸਭ ਤੋਂ ਉੱਚੇ ਸਮੇਤ ਪੂਰਾ ਰੋਜ਼ਾਨਾ TVL ਇਤਿਹਾਸ।",
          srcPhantom:"$rkuSOL ਮਿੰਟ ਦੇ ਧਾਰਕਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਚੱਲ ਰਹੀ ਸਪਲਾਈ।",
          srcSanctum:"ਪਿਛਲੇ 10 ਯੁੱਗਾਂ ਵਿੱਚ $rkuSOL ਲਈ ਪ੍ਰਾਪਤ APY।",
          srcRaiku:"Raiku ਦਾ ਅਧਿਕਾਰਤ ਸਟੇਕਿੰਗ ਪੰਨਾ — ਕੁੱਲ ਸਟੇਕ SOL ਅਤੇ ਲਾਈਵ ਵਟਾਂਦਰਾ ਦਰ।",
          srcCompass:"ਵੈਲੀਡੇਟਰ ਪ੍ਰੋਫਾਈਲ: ਕਮਿਸ਼ਨ, ਅਪਟਾਈਮ ਅਤੇ ਪ੍ਰਦਰਸ਼ਨ।",
          srcBrandName:"ਬ੍ਰਾਂਡ",
          srcBrand:"ਇਸ ਪੰਨੇ ਦੇ ਰੰਗ ਅਤੇ ਟਾਈਪ Raiku ਦੀ ਅਧਿਕਾਰਤ ਬ੍ਰਾਂਡ ਕਿੱਟ ਦੀ ਪਾਲਣਾ ਕਰਦੇ ਹਨ: Paper, Ink ਅਤੇ Geist।",
          footerLeft:"ਇੱਕ ਸੁਤੰਤਰ ਕਮਿਊਨਿਟੀ ਡੈਸ਼ਬੋਰਡ। Raiku ਨਾਲ ਸੰਬੰਧਿਤ ਨਹੀਂ।",
          chartAria:"ਅਮਰੀਕੀ ਡਾਲਰ ਵਿੱਚ $rkuSOL ਕੁੱਲ ਲੌਕ ਮੁੱਲ ਦਾ ਲਾਈਨ ਚਾਰਟ",
          statScore:"ਕੁੱਲ ਧਾਰਕ ਸਕੋਰ",
          statScoreSub:"ਸਾਰੇ ਧਾਰਕਾਂ ਦੇ ਬੈਲੈਂਸ-ਦਿਨ ਇਕੱਠੇ (1 $rkuSOL = ਰੋਜ਼ 1 ਪੁਆਇੰਟ), ਆਨ-ਚੇਨ ਸਪਲਾਈ ਇਤਿਹਾਸ ਤੋਂ। ਲਾਈਵ ਵਧਦਾ ਹੈ।",
          liveBadge:"ਲਾਈਵ",
        },
        fa: {
          snapBadge:"نما · 25 نوامبر 2026",
          footerSnap:"نما · 25 نوامبر 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · دفتر استیکینگ",
          langLabel:"زبان",
          kicker:"Raiku · استیکینگ نقدشونده در Solana",
          heroTitle:"همه SOL استیک‌شده با Raiku، در برابر دید همگان.",
          heroSub:"$rkuSOL توکن استیکینگ نقدشونده Raiku است. این صفحه عمومی دنبال می‌کند چه مقدار SOL پشت آن استیک شده، استخر چقدر ارزش دارد، چند کیف پول آن را نگه می‌دارند و مجموع از زمان راه‌اندازی چگونه حرکت کرده است — همه از منابع عمومی و قابل تأیید.",
          statStaked:"مجموع SOL استیک‌شده",
          heroFigSub:"از طریق استخر اعتبارسنج Raiku استیک شده و با $rkuSOL نمایش داده می‌شود — توکنی که در سراسر Solana DeFi نقدشونده می‌ماند و همچنان درآمد دارد.",
          statTvl:"ارزش کل قفل‌شده",
          statTvlSub:"ارزش دلاری استخر استیک (DefiLlama).",
          statHolders:"مجموع دارندگان",
          statHoldersSub:"کیف پول‌هایی که $rkuSOL دارند (Phantom).",
          statSupply:"عرضه $rkuSOL",
          statSupplySub:"توکن‌های در گردش (Phantom).",
          statApy:"APY استیکینگ",
          statApySub:"بازده تحقق‌یافته در 10 دوره اخیر (Sanctum).",
          statRate:"نرخ تبدیل",
          statRateSub:"SOL به ازای 1 $rkuSOL، از استیک ÷ عرضه.",
          statPrice:"قیمت $rkuSOL",
          statPriceSub:"از TVL ÷ عرضه (DefiLlama، Phantom).",
          chartTitle:"پیشرفت استیکینگ",
          chartTag:"TVL · USD · روزانه",
          chartIntro:"ارزش کل قفل‌شده استخر، روز به روز، از زمانی که DefiLlama در 19 سپتامبر 2026 ردیابی Raiku Staked SOL را آغاز کرد.",
          range30:"30 روز اخیر",
          rangeAll:"همه زمان",
          chg30Label:"تغییر 30 روزه",
          chg7Label:"تغییر 7 روزه",
          athNow:"اکنون",
          athOf:"از بالاترین رکورد",
          athHigh:"بالاترین رکورد",
          pointsTitle:"امتیاز دارندگان",
          pointsTag:"فارمینگ · وضعیت",
          pointsStatusTitle:"هنوز برنامه امتیاز رسمی وجود ندارد",
          pointsStatusBody:"تا این نما، Raiku هیچ برنامه امتیاز عمومی برای دارندگان $rkuSOL ندارد و هیچ مجموع امتیازی به‌طور رسمی منتشر نمی‌شود. آنچه دارندگان امروز به دست می‌آورند بازده است: APY بالا که از طریق نرخ تبدیل رو به رشد $rkuSOL پرداخت می‌شود. اگر Raiku برنامه امتیازی اعلام کند، ابتدا در کانال‌های رسمی آن ظاهر می‌شود — با هر ادعای امتیاز غیررسمی با احتیاط برخورد کنید.",
          trackerTitle:"دفتر امتیاز خودتان",
          trackerNote:"در پلتفرم‌هایی که فعالیت $rkuSOL را پاداش می‌دهند امتیاز فارم می‌کنید؟ اینجا حساب جاری نگه دارید. ورودی‌ها فقط تا وقتی این صفحه باز است زنده می‌مانند — چیزی ذخیره یا به جایی ارسال نمی‌شود.",
          platformLabel:"پلتفرم",
          pointsLabel:"امتیاز",
          noteLabel:"یادداشت (اختیاری)",
          addBtn:"افزودن ورودی",
          optOther:"دیگر",
          emptyLog:"هنوز ورودی نیست.",
          totalPoints:"مجموع امتیاز ثبت‌شده",
          deleteLabel:"حذف",
          aboutTitle:"بازده از کجا می‌آید",
          aboutTag:"$rkuSOL · درآمد",
          aboutIntro:"توکن استیکینگ نقدشونده معمولی از پاداش تورم و در بهترین حالت MEV درآمد دارد. $rkuSOL منبع سومی روی آن می‌افزاید: درآمد حراج‌های هماهنگی فضای بلاک Raiku.",
          earn1T:"پاداش استیکینگ",
          earn1B:"SOL استیک‌شده با اعتبارسنج Raiku پاداش تورم شبکه Solana را به دست می‌آورد. اعتبارسنج کمیسیون 0٪ و کمیسیون MEV ‏0٪ می‌گیرد، پس پاداش‌ها به‌طور کامل به استیکرها می‌رسد.",
          earn2T:"MEV",
          earn2B:"حداکثر ارزش قابل استخراج که اعتبارسنج هنگام تولید بلاک به دست می‌آورد با استخر به اشتراک گذاشته می‌شود و نرخ تبدیل $rkuSOL را در طول زمان بالا می‌برد.",
          earn3T:"درآمد حراج",
          earn3B:"Raiku فضای بلاک تضمینی را از طریق حراج‌های Ahead-of-Time (AOT) و Just-in-Time (JIT) به شرکت‌های معاملاتی که به گنجاندن قطعی نیاز دارند می‌فروشد. آن درآمد هماهنگی به دارندگان $rkuSOL برمی‌گردد — نخستین بار برای یک LST در Solana.",
          howTitle:"در سه گام استیک کنید",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com را باز کنید و کیف پول Solana مانند Phantom یا Solflare وصل کنید.",
          step2:"مقدار SOL را وارد و تأیید کنید. در برابر آن با نرخ تبدیل روز $rkuSOL دریافت می‌کنید.",
          step3:"$rkuSOL را برای درآمد نگه دارید، در سراسر Solana DeFi استفاده کنید، یا هر زمان از همان صفحه به SOL برگردانید.",
          stakeBtn:"استیک در stake.raiku.com",
          sourcesTitle:"منابع",
          srcLlama:"TVL امروز و تاریخچه کامل روزانه TVL، از جمله بالاترین رکورد.",
          srcPhantom:"تعداد دارندگان و عرضه در گردش مینت $rkuSOL.",
          srcSanctum:"APY تحقق‌یافته $rkuSOL در 10 دوره اخیر.",
          srcRaiku:"صفحه رسمی استیکینگ Raiku — مجموع SOL استیک‌شده و نرخ تبدیل زنده.",
          srcCompass:"نمایه اعتبارسنج: کمیسیون، آپتایم و عملکرد.",
          srcBrandName:"برند",
          srcBrand:"رنگ‌ها و تایپ این صفحه از کیت برند رسمی Raiku پیروی می‌کند: Paper، Ink و Geist.",
          footerLeft:"داشبورد اجتماعی مستقل. وابسته به Raiku نیست.",
          chartAria:"نمودار خطی ارزش کل قفل‌شده $rkuSOL به دلار آمریکا",
          statScore:"مجموع امتیاز دارندگان",
          statScoreSub:"روز-موجودی همه دارندگان ترکیب‌شده (1 $rkuSOL = روزی 1 امتیاز)، از تاریخچه عرضه روی زنجیره. زنده رشد می‌کند.",
          liveBadge:"زنده",
        },
        ps: {
          snapBadge:"سنیپ شاټ · 25 نومبر 2026",
          footerSnap:"سنیپ شاټ · 25 نومبر 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · سټیکینګ لیجر",
          langLabel:"ژبه",
          kicker:"Raiku · په Solana کې مایع سټیکینګ",
          heroTitle:"هر SOL چې له Raiku سره سټیک شوی، د ټولو په وړاندې.",
          heroSub:"$rkuSOL د Raiku مایع سټیکینګ ټوکن دی. دا عامه پاڼه تعقیبوي چې څومره SOL ورپسې سټیک شوی، حوض څومره ارزښت لري، څومره بټوې یې لري، او له پیل راهیسې ټول څنګه خوځېدلی — ټول له عامه، د تایید وړ سرچینو څخه.",
          statStaked:"ټول سټیک شوی SOL",
          heroFigSub:"د Raiku د تایید کوونکي حوض له لارې سټیک شوی او په $rkuSOL ښودل کېږي — یو ټوکن چې په ټول Solana DeFi کې مایع پاتې کېږي او ګټه کوي.",
          statTvl:"ټول بند شوی ارزښت",
          statTvlSub:"د سټیک حوض ډالر ارزښت (DefiLlama).",
          statHolders:"ټول لرونکي",
          statHoldersSub:"هغه بټوې چې $rkuSOL لري (Phantom).",
          statSupply:"د $rkuSOL عرضه",
          statSupplySub:"په دوران کې ټوکنونه (Phantom).",
          statApy:"د سټیکینګ APY",
          statApySub:"په وروستیو 10 دورو کې ترلاسه شوی حاصل (Sanctum).",
          statRate:"د تبادلې نرخ",
          statRateSub:"د 1 $rkuSOL لپاره SOL، له سټیک ÷ عرضه څخه.",
          statPrice:"د $rkuSOL بیه",
          statPriceSub:"له TVL ÷ عرضه څخه (DefiLlama، Phantom).",
          chartTitle:"د سټیکینګ پرمختګ",
          chartTag:"TVL · USD · ورځنی",
          chartIntro:"د حوض ټول بند شوی ارزښت، ورځ په ورځ، له هغه وخت راهیسې چې DefiLlama د 2026 د سپتمبر په 19 د Raiku Staked SOL تعقیب پیل کړ.",
          range30:"وروستۍ 30 ورځې",
          rangeAll:"ټول وخت",
          chg30Label:"د 30 ورځو بدلون",
          chg7Label:"د 7 ورځو بدلون",
          athNow:"اوس",
          athOf:"د ټول وخت لوړې کچې څخه",
          athHigh:"د ټول وخت لوړه کچه",
          pointsTitle:"د لرونکو نمرې",
          pointsTag:"فارمینګ · حالت",
          pointsStatusTitle:"تر اوسه رسمي د نمرو پروګرام نشته",
          pointsStatusBody:"تر دې سنیپ شاټ پورې، Raiku د $rkuSOL لرونکو لپاره هېڅ عامه د نمرو پروګرام نه چلوي، او هېڅ د نمرو ټول په رسمي ډول نه خپرېږي. هغه څه چې لرونکي نن ګټي حاصل دی: پورته APY، چې د مخ په زیاتېدو $rkuSOL تبادلې نرخ له لارې ورکول کېږي. که Raiku د نمرو پروګرام اعلان کړي، لومړی به یې په رسمي چینلونو کې راڅرګند شي — له هر غیر رسمي نمرو ادعا سره په احتیاط چلند وکړئ.",
          trackerTitle:"ستاسو خپل د نمرو لاګ",
          trackerNote:"په هغو پلیټفارمونو کې نمرې فارم کوئ چې د $rkuSOL فعالیت ته انعام ورکوي؟ دلته روان حساب وساتئ. داخلې یوازې تر هغه ژوندۍ دي چې دا پاڼه خلاصه وي — هېڅ شی نه ساتل کېږي او نه چېرته لېږل کېږي.",
          platformLabel:"پلیټفارم",
          pointsLabel:"نمرې",
          noteLabel:"یادونه (اختیاري)",
          addBtn:"داخله زیاته کړئ",
          optOther:"نور",
          emptyLog:"تر اوسه هېڅ داخله نشته.",
          totalPoints:"ټول ثبت شوې نمرې",
          deleteLabel:"ړنګ کړئ",
          aboutTitle:"حاصل له کومه راځي",
          aboutTag:"$rkuSOL · عاید",
          aboutIntro:"یو دودیز مایع سټیکینګ ټوکن د انفلاسیون له انعامونو او په غوره حالت کې له MEV څخه ګټي. $rkuSOL دریمه سرچینه ورزیاتوي: د Raiku د بلاک ځای همغږۍ لیلامونو عاید.",
          earn1T:"د سټیکینګ انعامونه",
          earn1B:"هغه SOL چې د Raiku له تایید کوونکي سره سټیک شوی د Solana شبکې د انفلاسیون انعامونه ګټي. تایید کوونکی 0٪ کمیشن او 0٪ MEV کمیشن اخلي، نو انعامونه په بشپړ ډول سټیکرانو ته ځي.",
          earn2T:"MEV",
          earn2B:"هغه اعظمي د ایستلو وړ ارزښت چې تایید کوونکی د بلاکونو جوړولو پر مهال نیسي له حوض سره شریکېږي، او د وخت په تېرېدو د $rkuSOL تبادلې نرخ لوړوي.",
          earn3T:"د لیلام عاید",
          earn3B:"Raiku د Ahead-of-Time (AOT) او Just-in-Time (JIT) لیلامونو له لارې تضمین شوی بلاک ځای هغو سوداګریزو شرکتونو ته پلوري چې ډاډمن شاملولو ته اړتیا لري. هغه همغږۍ عاید د $rkuSOL لرونکو ته بېرته ځي — د Solana LST لپاره لومړی ځل.",
          howTitle:"په دریو ګامونو کې سټیک وکړئ",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com پرانیزئ او د Phantom یا Solflare په څېر Solana بټوه وصل کړئ.",
          step2:"د سټیک کولو لپاره د SOL اندازه ولیکئ او تایید یې کړئ. په بدل کې د ورځې په تبادلې نرخ $rkuSOL ترلاسه کوئ.",
          step3:"د ګټې لپاره $rkuSOL وساتئ، په ټول Solana DeFi کې یې وکاروئ، یا له هماغې پاڼې څخه هر وخت بېرته SOL ته یې وګرځوئ.",
          stakeBtn:"په stake.raiku.com کې سټیک وکړئ",
          sourcesTitle:"سرچینې",
          srcLlama:"نننی TVL او بشپړ ورځنی TVL تاریخ، د ټول وخت لوړې کچې په شمول.",
          srcPhantom:"د $rkuSOL مینټ د لرونکو شمېر او په دوران کې عرضه.",
          srcSanctum:"په وروستیو 10 دورو کې د $rkuSOL ترلاسه شوی APY.",
          srcRaiku:"د Raiku رسمي سټیکینګ پاڼه — ټول سټیک شوی SOL او ژوندی تبادلې نرخ.",
          srcCompass:"د تایید کوونکي پروفایل: کمیشن، اپټایم او فعالیت.",
          srcBrandName:"برانډ",
          srcBrand:"د دې پاڼې رنګونه او ټایپ د Raiku له رسمي برانډ کټ څخه پیروي کوي: Paper، Ink او Geist.",
          footerLeft:"یو خپلواک ټولنیز ډشبورډ. له Raiku سره تړاو نه لري.",
          chartAria:"په امریکایي ډالرو کې د $rkuSOL ټول بند شوي ارزښت کرښه چارټ",
          statScore:"د لرونکو ټولې نمرې",
          statScoreSub:"د ټولو لرونکو بیلانس-ورځې یوځای (1 $rkuSOL = په ورځ 1 نمره)، له آن-چین عرضه تاریخ څخه. ژوندۍ وده کوي.",
          liveBadge:"ژوندی",
        },
        uk: {
          snapBadge:"Знімок · 25 лис 2026",
          footerSnap:"ЗНІМОК · 25 ЛИС 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · РЕЄСТР СТЕЙКІНГУ",
          langLabel:"Мова",
          kicker:"Raiku · Ліквідний стейкінг на Solana",
          heroTitle:"Кожен SOL, застейканий з Raiku, на очах у всіх.",
          heroSub:"$rkuSOL — токен ліквідного стейкінгу Raiku. Ця публічна сторінка відстежує, скільки SOL застейкано за ним, скільки коштує пул, скільки гаманців його тримають і як рухалася сума від запуску — усе з публічних джерел, що можна перевірити.",
          statStaked:"Усього SOL у стейкінгу",
          heroFigSub:"Застейкано через пул валідаторів Raiku і представлено $rkuSOL — токеном, що й далі заробляє, лишаючись ліквідним у всьому Solana DeFi.",
          statTvl:"Загальна заблокована вартість",
          statTvlSub:"Вартість пулу стейкінгу в доларах США (DefiLlama).",
          statHolders:"Усього власників",
          statHoldersSub:"Гаманці, що тримають $rkuSOL (Phantom).",
          statSupply:"Пропозиція $rkuSOL",
          statSupplySub:"Токени в обігу (Phantom).",
          statApy:"APY стейкінгу",
          statApySub:"Реалізована дохідність за останні 10 епох (Sanctum).",
          statRate:"Курс обміну",
          statRateSub:"SOL за 1 $rkuSOL, випливає зі стейк ÷ пропозиція.",
          statPrice:"Ціна $rkuSOL",
          statPriceSub:"Випливає з TVL ÷ пропозиція (DefiLlama, Phantom).",
          chartTitle:"Прогрес стейкінгу",
          chartTag:"TVL · USD · Щодня",
          chartIntro:"Загальна заблокована вартість пулу, день за днем, відколи DefiLlama почала відстежувати Raiku Staked SOL 19 вересня 2026 року.",
          range30:"Останні 30 днів",
          rangeAll:"За весь час",
          chg30Label:"Зміна за 30 днів",
          chg7Label:"Зміна за 7 днів",
          athNow:"Зараз",
          athOf:"від історичного максимуму",
          athHigh:"Історичний максимум",
          pointsTitle:"Бали власників",
          pointsTag:"Фармінг · Статус",
          pointsStatusTitle:"Офіційної програми балів ще немає",
          pointsStatusBody:"Станом на цей знімок Raiku не має публічної програми балів для власників $rkuSOL, і жодна сума балів офіційно ніде не публікується. Те, що власники заробляють сьогодні, — дохідність: APY вище, що виплачується через зростаючий курс обміну $rkuSOL. Якщо Raiku оголосить програму балів, вона з'явиться спочатку в офіційних каналах Raiku — ставтеся обережно до будь-яких неофіційних заяв про бали.",
          trackerTitle:"Ваш власний журнал балів",
          trackerNote:"Фармите бали на платформах, що винагороджують активність $rkuSOL? Ведіть поточний облік тут. Записи живуть лише поки ця сторінка відкрита — нічого не зберігається і нікуди не надсилається.",
          platformLabel:"Платформа",
          pointsLabel:"Бали",
          noteLabel:"Нотатка (необов'язково)",
          addBtn:"Додати запис",
          optOther:"Інше",
          emptyLog:"Записів ще немає.",
          totalPoints:"Усього балів записано",
          deleteLabel:"Видалити",
          aboutTitle:"Звідки береться дохідність",
          aboutTag:"$rkuSOL · Доходи",
          aboutIntro:"Звичайний токен ліквідного стейкінгу заробляє на інфляційних винагородах і щонайбільше на MEV. $rkuSOL додає третє джерело: дохід від аукціонів координації блокспейсу Raiku.",
          earn1T:"Винагороди стейкінгу",
          earn1B:"SOL, застейканий з валідатором Raiku, заробляє інфляційні винагороди мережі Solana. Валідатор бере 0% комісії та 0% комісії MEV, тож винагороди повністю переходять стейкерам.",
          earn2T:"MEV",
          earn2B:"Максимальна вартість, яку валідатор захоплює під час створення блоків, ділиться з пулом, підвищуючи курс обміну $rkuSOL з часом.",
          earn3T:"Дохід від аукціонів",
          earn3B:"Raiku продає гарантований блокспейс через аукціони Ahead-of-Time (AOT) і Just-in-Time (JIT) торговельним фірмам, яким потрібне певне включення. Цей дохід від координації повертається власникам $rkuSOL — уперше для LST на Solana.",
          howTitle:"Стейкайте у три кроки",
          howTag:"stake.raiku.com",
          step1:"Відкрийте stake.raiku.com і підключіть гаманець Solana, як-от Phantom або Solflare.",
          step2:"Введіть кількість SOL і підтвердьте. Натомість ви отримаєте $rkuSOL за курсом дня.",
          step3:"Тримайте $rkuSOL, щоб заробляти, використовуйте його в усьому Solana DeFi або виводьте назад у SOL будь-коли з тієї ж сторінки.",
          stakeBtn:"Стейкати на stake.raiku.com",
          sourcesTitle:"Джерела",
          srcLlama:"TVL сьогодні та повна щоденна історія TVL, включно з історичним максимумом.",
          srcPhantom:"Кількість власників і пропозиція в обігу мінта $rkuSOL.",
          srcSanctum:"Реалізована APY для $rkuSOL за останні 10 епох.",
          srcRaiku:"Офіційна сторінка стейкінгу Raiku — усього SOL у стейкінгу та живий курс обміну.",
          srcCompass:"Профіль валідатора: комісія, аптайм і продуктивність.",
          srcBrandName:"Бренд",
          srcBrand:"Кольори та шрифт цієї сторінки відповідають офіційному бренд-кіту Raiku: Paper, Ink і Geist.",
          footerLeft:"Незалежний громадський дашборд. Не пов'язаний з Raiku.",
          chartAria:"Лінійний графік загальної заблокованої вартості $rkuSOL у доларах США",
          statScore:"Загальний бал власників",
          statScoreSub:"Баланс-дні всіх власників разом (1 $rkuSOL = 1 бал на день), з історії пропозиції в мережі. Зростає наживо.",
          liveBadge:"Наживо",
        },
        pl: {
          snapBadge:"Migawka · 25 lis 2026",
          footerSnap:"MIGAWKA · 25 LIS 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REJESTR STAKINGU",
          langLabel:"Język",
          kicker:"Raiku · Płynny staking na Solanie",
          heroTitle:"Każdy SOL zestake'owany z Raiku, na widoku wszystkich.",
          heroSub:"$rkuSOL to token płynnego stakingu Raiku. Ta publiczna strona śledzi, ile SOL jest za nim zestake'owane, ile wart jest pula, ile portfeli go trzyma i jak suma zmieniała się od startu — wszystko z publicznych, weryfikowalnych źródeł.",
          statStaked:"Łącznie SOL w stakingu",
          heroFigSub:"Zestake'owany przez pulę walidatorów Raiku i reprezentowany przez $rkuSOL — token, który nadal zarabia, pozostając płynny w całym Solana DeFi.",
          statTvl:"Łączna zablokowana wartość",
          statTvlSub:"Wartość puli stakingowej w dolarach USA (DefiLlama).",
          statHolders:"Łączna liczba posiadaczy",
          statHoldersSub:"Portfele trzymające $rkuSOL (Phantom).",
          statSupply:"Podaż $rkuSOL",
          statSupplySub:"Tokeny w obiegu (Phantom).",
          statApy:"APY stakingu",
          statApySub:"Zrealizowana stopa zwrotu z ostatnich 10 epok (Sanctum).",
          statRate:"Kurs wymiany",
          statRateSub:"SOL za 1 $rkuSOL, wynikający ze stake ÷ podaż.",
          statPrice:"Cena $rkuSOL",
          statPriceSub:"Wynikająca z TVL ÷ podaż (DefiLlama, Phantom).",
          chartTitle:"Postęp stakingu",
          chartTag:"TVL · USD · Dziennie",
          chartIntro:"Łączna zablokowana wartość puli, dzień po dniu, odkąd DefiLlama zaczęła śledzić Raiku Staked SOL 19 września 2026 roku.",
          range30:"Ostatnie 30 dni",
          rangeAll:"Cały okres",
          chg30Label:"Zmiana 30-dniowa",
          chg7Label:"Zmiana 7-dniowa",
          athNow:"Teraz",
          athOf:"historycznego maksimum",
          athHigh:"Historyczne maksimum",
          pointsTitle:"Punkty posiadaczy",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Brak jeszcze oficjalnego programu punktowego",
          pointsStatusBody:"Na dzień tej migawki Raiku nie prowadzi publicznego programu punktowego dla posiadaczy $rkuSOL, a żadna suma punktów nie jest oficjalnie publikowana. To, co posiadacze zarabiają dziś, to stopa zwrotu: powyższe APY, wypłacane przez rosnący kurs wymiany $rkuSOL. Jeśli Raiku ogłosi program punktowy, pojawi się najpierw w oficjalnych kanałach Raiku — traktuj wszelkie nieoficjalne twierdzenia o punktach ostrożnie.",
          trackerTitle:"Twój własny dziennik punktów",
          trackerNote:"Farmisz punkty na platformach nagradzających aktywność $rkuSOL? Prowadź bieżący rejestr tutaj. Wpisy żyją tylko, póki ta strona jest otwarta — nic nie jest zapisywane ani nigdzie wysyłane.",
          platformLabel:"Platforma",
          pointsLabel:"Punkty",
          noteLabel:"Notatka (opcjonalnie)",
          addBtn:"Dodaj wpis",
          optOther:"Inne",
          emptyLog:"Brak jeszcze wpisów.",
          totalPoints:"Łącznie zapisanych punktów",
          deleteLabel:"Usuń",
          aboutTitle:"Skąd bierze się stopa zwrotu",
          aboutTag:"$rkuSOL · Zarobki",
          aboutIntro:"Zwykły token płynnego stakingu zarabia na nagrodach inflacyjnych i co najwyżej na MEV. $rkuSOL dokłada trzecie źródło: przychód z aukcji koordynacji przestrzeni blokowej Raiku.",
          earn1T:"Nagrody stakingowe",
          earn1B:"SOL zestake'owany u walidatora Raiku zarabia nagrody inflacyjne sieci Solana. Walidator pobiera 0% prowizji i 0% prowizji MEV, więc nagrody trafiają w całości do stakerów.",
          earn2T:"MEV",
          earn2B:"Maksymalna możliwa do wydobycia wartość, którą walidator przechwytuje podczas tworzenia bloków, jest dzielona z pulą, podnosząc z czasem kurs wymiany $rkuSOL.",
          earn3T:"Przychód z aukcji",
          earn3B:"Raiku sprzedaje gwarantowaną przestrzeń blokową w aukcjach Ahead-of-Time (AOT) i Just-in-Time (JIT) firmom tradingowym, które potrzebują pewnego włączenia. Ten przychód z koordynacji wraca do posiadaczy $rkuSOL — po raz pierwszy dla LST na Solanie.",
          howTitle:"Stake'uj w trzech krokach",
          howTag:"stake.raiku.com",
          step1:"Otwórz stake.raiku.com i podłącz portfel Solana, np. Phantom lub Solflare.",
          step2:"Wpisz kwotę SOL i potwierdź. W zamian otrzymasz $rkuSOL po kursie z tego dnia.",
          step3:"Trzymaj $rkuSOL, aby zarabiać, używaj go w całym Solana DeFi lub wycofaj z powrotem do SOL w dowolnej chwili z tej samej strony.",
          stakeBtn:"Stake'uj na stake.raiku.com",
          sourcesTitle:"Źródła",
          srcLlama:"Dzisiejsze TVL i pełna dzienna historia TVL, w tym historyczne maksimum.",
          srcPhantom:"Liczba posiadaczy i podaż w obiegu minta $rkuSOL.",
          srcSanctum:"Zrealizowana APY dla $rkuSOL z ostatnich 10 epok.",
          srcRaiku:"Oficjalna strona stakingu Raiku — łącznie SOL w stakingu i bieżący kurs wymiany.",
          srcCompass:"Profil walidatora: prowizja, czas pracy i wydajność.",
          srcBrandName:"Marka",
          srcBrand:"Kolory i typografia tej strony podążają za oficjalnym brand kitem Raiku: Paper, Ink i Geist.",
          footerLeft:"Niezależny dashboard społeczności. Niepowiązany z Raiku.",
          chartAria:"Wykres liniowy łącznej zablokowanej wartości $rkuSOL w dolarach USA",
          statScore:"Łączny wynik posiadaczy",
          statScoreSub:"Saldo-dni wszystkich posiadaczy razem (1 $rkuSOL = 1 punkt dziennie), z historii podaży on-chain. Rośnie na żywo.",
          liveBadge:"Na żywo",
        },
        nl: {
          snapBadge:"Momentopname · 25 nov 2026",
          footerSnap:"MOMENTOPNAME · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKINGREGISTER",
          langLabel:"Taal",
          kicker:"Raiku · Liquide staking op Solana",
          heroTitle:"Elke SOL die met Raiku is gestaket, openbaar voor iedereen.",
          heroSub:"$rkuSOL is de liquide-stakingtoken van Raiku. Deze openbare pagina volgt hoeveel SOL erachter is gestaket, wat de pool waard is, hoeveel wallets hem houden en hoe het totaal sinds de lancering bewoog — alles uit openbare, verifieerbare bronnen.",
          statStaked:"Totaal gestakete SOL",
          heroFigSub:"Gestaket via de validatorpool van Raiku en vertegenwoordigd door $rkuSOL — een token die blijft verdienen terwijl hij liquide blijft in heel Solana DeFi.",
          statTvl:"Totale vergrendelde waarde",
          statTvlSub:"De waarde in Amerikaanse dollars van de stakingpool (DefiLlama).",
          statHolders:"Totaal aantal houders",
          statHoldersSub:"Wallets die $rkuSOL houden (Phantom).",
          statSupply:"$rkuSOL-aanbod",
          statSupplySub:"Tokens in omloop (Phantom).",
          statApy:"Staking-APY",
          statApySub:"Gerealiseerd rendement over de laatste 10 epochs (Sanctum).",
          statRate:"Wisselkoers",
          statRateSub:"SOL per 1 $rkuSOL, afgeleid uit stake ÷ aanbod.",
          statPrice:"$rkuSOL-prijs",
          statPriceSub:"Afgeleid uit TVL ÷ aanbod (DefiLlama, Phantom).",
          chartTitle:"Stakingvoortgang",
          chartTag:"TVL · USD · Dagelijks",
          chartIntro:"De totale vergrendelde waarde van de pool, dag na dag, sinds DefiLlama Raiku Staked SOL begon te volgen op 19 september 2026.",
          range30:"Laatste 30 dagen",
          rangeAll:"Alle tijd",
          chg30Label:"Verandering in 30 dagen",
          chg7Label:"Verandering in 7 dagen",
          athNow:"Nu",
          athOf:"van het hoogste punt ooit",
          athHigh:"Hoogste punt ooit",
          pointsTitle:"Houderspunten",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Nog geen officieel puntenprogramma",
          pointsStatusBody:"Tot deze momentopname heeft Raiku geen openbaar puntenprogramma voor $rkuSOL-houders en wordt er nergens officieel een puntentotaal gepubliceerd. Wat houders vandaag verdienen is rendement: de APY hierboven, uitbetaald via de stijgende wisselkoers van $rkuSOL. Als Raiku een puntenprogramma aankondigt, verschijnt dat eerst op de officiële kanalen van Raiku — behandel alle onofficiële puntenclaims met voorzichtigheid.",
          trackerTitle:"Je eigen puntenlogboek",
          trackerNote:"Punten farmen op platforms die $rkuSOL-activiteit belonen? Houd hier een lopende telling bij. Items leven alleen zolang deze pagina open is — er wordt niets opgeslagen of ergens heen gestuurd.",
          platformLabel:"Platform",
          pointsLabel:"Punten",
          noteLabel:"Notitie (optioneel)",
          addBtn:"Item toevoegen",
          optOther:"Andere",
          emptyLog:"Nog geen items.",
          totalPoints:"Totaal gelogde punten",
          deleteLabel:"Verwijderen",
          aboutTitle:"Waar het rendement vandaan komt",
          aboutTag:"$rkuSOL · Verdiensten",
          aboutIntro:"Een gewone liquide-stakingtoken verdient aan inflatiebeloningen en in het beste geval MEV. $rkuSOL stapelt er een derde bron bovenop: inkomsten uit de blockspace-coördinatieveilingen van Raiku.",
          earn1T:"Stakingbeloningen",
          earn1B:"SOL die bij de validator van Raiku is gestaket, verdient de inflatiebeloningen van het Solana-netwerk. De validator rekent 0% commissie en 0% MEV-commissie, dus gaan de beloningen volledig naar stakers.",
          earn2T:"MEV",
          earn2B:"De maximaal te extraheren waarde die de validator tijdens het produceren van blokken vangt, wordt gedeeld met de pool, waardoor de wisselkoers van $rkuSOL in de loop van de tijd stijgt.",
          earn3T:"Veilinginkomsten",
          earn3B:"Raiku verkoopt gegarandeerde blockspace via Ahead-of-Time (AOT)- en Just-in-Time (JIT)-veilingen aan handelsfirma's die zekere inclusie nodig hebben. Die coördinatie-inkomsten vloeien terug naar $rkuSOL-houders — een primeur voor een Solana-LST.",
          howTitle:"Staken in drie stappen",
          howTag:"stake.raiku.com",
          step1:"Open stake.raiku.com en verbind een Solana-wallet zoals Phantom of Solflare.",
          step2:"Voer een bedrag aan SOL in en bevestig. Je ontvangt $rkuSOL tegen de wisselkoers van die dag.",
          step3:"Houd $rkuSOL om te verdienen, gebruik hem in heel Solana DeFi, of unstake op elk moment terug naar SOL vanaf dezelfde pagina.",
          stakeBtn:"Staken op stake.raiku.com",
          sourcesTitle:"Bronnen",
          srcLlama:"TVL van vandaag en de volledige dagelijkse TVL-geschiedenis, inclusief het hoogste punt ooit.",
          srcPhantom:"Aantal houders en circulerend aanbod van de $rkuSOL-mint.",
          srcSanctum:"Gerealiseerde APY voor $rkuSOL over de laatste 10 epochs.",
          srcRaiku:"De officiële stakingpagina van Raiku — totaal gestakete SOL en de live wisselkoers.",
          srcCompass:"Validatorprofiel: commissie, uptime en prestaties.",
          srcBrandName:"Merk",
          srcBrand:"De kleuren en typografie van deze pagina volgen de officiële brandkit van Raiku: Paper, Ink en Geist.",
          footerLeft:"Een onafhankelijk communitydashboard. Niet verbonden aan Raiku.",
          chartAria:"Lijngrafiek van de totale vergrendelde waarde van $rkuSOL in Amerikaanse dollars",
          statScore:"Totale houdersscore",
          statScoreSub:"Saldo-dagen van alle houders samen (1 $rkuSOL = 1 punt per dag), uit de on-chain aanbodgeschiedenis. Groeit live.",
          liveBadge:"Live",
        },
        ta: {
          snapBadge:"ஸ்னாப்ஷாட் · 25 நவ 2026",
          footerSnap:"ஸ்னாப்ஷாட் · 25 நவ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ஸ்டேக்கிங் பேரேடு",
          langLabel:"மொழி",
          kicker:"Raiku · Solana-இல் லிக்விட் ஸ்டேக்கிங்",
          heroTitle:"Raiku உடன் ஸ்டேக் செய்யப்பட்ட ஒவ்வொரு SOL-உம், அனைவரின் பார்வையில்.",
          heroSub:"$rkuSOL என்பது Raiku-இன் லிக்விட் ஸ்டேக்கிங் டோக்கன். இந்தப் பொதுப் பக்கம் அதன் பின்னால் எவ்வளவு SOL ஸ்டேக் செய்யப்பட்டுள்ளது, பூல் எவ்வளவு மதிப்புடையது, எத்தனை வாலெட்டுகள் அதை வைத்திருக்கின்றன, வெளியீட்டிலிருந்து மொத்தம் எப்படி நகர்ந்தது என்பதைக் கண்காணிக்கிறது — அனைத்தும் பொது, சரிபார்க்கக்கூடிய மூலங்களிலிருந்து.",
          statStaked:"மொத்த ஸ்டேக் செய்யப்பட்ட SOL",
          heroFigSub:"Raiku-இன் வேலிடேட்டர் பூல் வழியாக ஸ்டேக் செய்யப்பட்டு $rkuSOL-ஆல் குறிக்கப்படுகிறது — Solana DeFi முழுவதும் லிக்விடாக இருந்துகொண்டே சம்பாதிக்கும் டோக்கன்.",
          statTvl:"மொத்த பூட்டப்பட்ட மதிப்பு",
          statTvlSub:"ஸ்டேக் பூலின் அமெரிக்க டாலர் மதிப்பு (DefiLlama).",
          statHolders:"மொத்த வைத்திருப்பவர்கள்",
          statHoldersSub:"$rkuSOL வைத்திருக்கும் வாலெட்டுகள் (Phantom).",
          statSupply:"$rkuSOL விநியோகம்",
          statSupplySub:"புழக்கத்தில் உள்ள டோக்கன்கள் (Phantom).",
          statApy:"ஸ்டேக்கிங் APY",
          statApySub:"கடைசி 10 எபோக்குகளில் உணரப்பட்ட விளைச்சல் (Sanctum).",
          statRate:"மாற்று விகிதம்",
          statRateSub:"1 $rkuSOL-க்கு SOL, ஸ்டேக் ÷ விநியோகத்திலிருந்து.",
          statPrice:"$rkuSOL விலை",
          statPriceSub:"TVL ÷ விநியோகத்திலிருந்து (DefiLlama, Phantom).",
          chartTitle:"ஸ்டேக்கிங் முன்னேற்றம்",
          chartTag:"TVL · USD · தினசரி",
          chartIntro:"DefiLlama 19 செப்டம்பர் 2026 அன்று Raiku Staked SOL-ஐக் கண்காணிக்கத் தொடங்கியதிலிருந்து, பூலின் மொத்த பூட்டப்பட்ட மதிப்பு, நாள்தோறும்.",
          range30:"கடைசி 30 நாட்கள்",
          rangeAll:"எல்லா காலமும்",
          chg30Label:"30-நாள் மாற்றம்",
          chg7Label:"7-நாள் மாற்றம்",
          athNow:"இப்போது",
          athOf:"எல்லாக் கால உச்சத்தில்",
          athHigh:"எல்லாக் கால உச்சம்",
          pointsTitle:"வைத்திருப்பவர் புள்ளிகள்",
          pointsTag:"ஃபார்மிங் · நிலை",
          pointsStatusTitle:"இன்னும் அதிகாரப்பூர்வ புள்ளி திட்டம் இல்லை",
          pointsStatusBody:"இந்த ஸ்னாப்ஷாட் வரை, Raiku $rkuSOL வைத்திருப்பவர்களுக்கு எந்தப் பொதுப் புள்ளித் திட்டத்தையும் நடத்தவில்லை, எந்தப் புள்ளி மொத்தமும் அதிகாரப்பூர்வமாக எங்கும் வெளியிடப்படவில்லை. வைத்திருப்பவர்கள் இன்று சம்பாதிப்பது விளைச்சல்: மேலே உள்ள APY, உயரும் $rkuSOL மாற்று விகிதத்தின் வழியாக வழங்கப்படுகிறது. Raiku புள்ளித் திட்டத்தை அறிவித்தால், அது முதலில் Raiku-இன் அதிகாரப்பூர்வ சேனல்களில் தோன்றும் — எந்த அதிகாரப்பூர்வமற்ற புள்ளிக் கூற்றையும் எச்சரிக்கையுடன் கையாளுங்கள்.",
          trackerTitle:"உங்கள் சொந்த புள்ளிப் பதிவு",
          trackerNote:"$rkuSOL செயல்பாட்டைப் பாராட்டும் தளங்களில் புள்ளிகளை ஃபார்ம் செய்கிறீர்களா? இங்கே இயங்கும் எண்ணிக்கையை வைத்திருங்கள். உள்ளீடுகள் இந்தப் பக்கம் திறந்திருக்கும் வரை மட்டுமே இருக்கும் — எதுவும் சேமிக்கப்படாது அல்லது எங்கும் அனுப்பப்படாது.",
          platformLabel:"தளம்",
          pointsLabel:"புள்ளிகள்",
          noteLabel:"குறிப்பு (விருப்பம்)",
          addBtn:"உள்ளீடு சேர்",
          optOther:"மற்றவை",
          emptyLog:"இன்னும் உள்ளீடுகள் இல்லை.",
          totalPoints:"பதிவு செய்யப்பட்ட மொத்த புள்ளிகள்",
          deleteLabel:"நீக்கு",
          aboutTitle:"விளைச்சல் எங்கிருந்து வருகிறது",
          aboutTag:"$rkuSOL · வருவாய்",
          aboutIntro:"வழக்கமான லிக்விட் ஸ்டேக்கிங் டோக்கன் பணவீக்க வெகுமதிகளிலிருந்தும், அதிகபட்சம் MEV-இலிருந்தும் சம்பாதிக்கிறது. $rkuSOL அதன் மீது மூன்றாவது மூலத்தைச் சேர்க்கிறது: Raiku-இன் பிளாக்ஸ்பேஸ் ஒருங்கிணைப்பு ஏல வருவாய்.",
          earn1T:"ஸ்டேக்கிங் வெகுமதிகள்",
          earn1B:"Raiku-இன் வேலிடேட்டருடன் ஸ்டேக் செய்யப்பட்ட SOL, Solana நெட்வொர்க்கின் பணவீக்க வெகுமதிகளைச் சம்பாதிக்கிறது. வேலிடேட்டர் 0% கமிஷனும் 0% MEV கமிஷனும் எடுக்கிறது, எனவே வெகுமதிகள் முழுமையாக ஸ்டேக்கர்களுக்குச் செல்கின்றன.",
          earn2T:"MEV",
          earn2B:"பிளாக்குகளை உருவாக்கும் போது வேலிடேட்டர் பிடிக்கும் அதிகபட்ச பிரித்தெடுக்கக்கூடிய மதிப்பு பூலுடன் பகிரப்பட்டு, காலப்போக்கில் $rkuSOL மாற்று விகிதத்தை உயர்த்துகிறது.",
          earn3T:"ஏல வருவாய்",
          earn3B:"Raiku உத்தரவாதமான பிளாக்ஸ்பேஸை Ahead-of-Time (AOT) மற்றும் Just-in-Time (JIT) ஏலங்கள் வழியாக, உறுதியான சேர்க்கை தேவைப்படும் வர்த்தக நிறுவனங்களுக்கு விற்கிறது. அந்த ஒருங்கிணைப்பு வருவாய் $rkuSOL வைத்திருப்பவர்களுக்குத் திரும்புகிறது — Solana LST-க்கு முதல் முறையாக.",
          howTitle:"மூன்று படிகளில் ஸ்டேக் செய்யுங்கள்",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com-ஐத் திறந்து Phantom அல்லது Solflare போன்ற Solana வாலெட்டை இணைக்கவும்.",
          step2:"ஸ்டேக் செய்ய SOL தொகையை உள்ளிட்டு உறுதிப்படுத்தவும். பதிலாக அன்றைய மாற்று விகிதத்தில் $rkuSOL பெறுவீர்கள்.",
          step3:"சம்பாதிக்க $rkuSOL-ஐ வைத்திருங்கள், Solana DeFi முழுவதும் பயன்படுத்துங்கள், அல்லது அதே பக்கத்திலிருந்து எப்போது வேண்டுமானாலும் SOL-ஆக மீண்டும் மாற்றுங்கள்.",
          stakeBtn:"stake.raiku.com-இல் ஸ்டேக் செய்",
          sourcesTitle:"மூலங்கள்",
          srcLlama:"இன்றைய TVL மற்றும் எல்லாக் கால உச்சம் உட்பட முழு தினசரி TVL வரலாறு.",
          srcPhantom:"$rkuSOL மிண்டின் வைத்திருப்பவர் எண்ணிக்கை மற்றும் புழக்க விநியோகம்.",
          srcSanctum:"கடைசி 10 எபோக்குகளில் $rkuSOL-க்கு உணரப்பட்ட APY.",
          srcRaiku:"Raiku-இன் அதிகாரப்பூர்வ ஸ்டேக்கிங் பக்கம் — மொத்த ஸ்டேக் செய்யப்பட்ட SOL மற்றும் நேரடி மாற்று விகிதம்.",
          srcCompass:"வேலிடேட்டர் சுயவிவரம்: கமிஷன், இயக்க நேரம் மற்றும் செயல்திறன்.",
          srcBrandName:"பிராண்ட்",
          srcBrand:"இந்தப் பக்கத்தின் நிறங்களும் எழுத்தும் Raiku-இன் அதிகாரப்பூர்வ பிராண்ட் கிட்டைப் பின்பற்றுகின்றன: Paper, Ink மற்றும் Geist.",
          footerLeft:"ஒரு சுயாதீன சமூக டாஷ்போர்டு. Raiku உடன் தொடர்பில்லை.",
          chartAria:"அமெரிக்க டாலரில் $rkuSOL மொத்த பூட்டப்பட்ட மதிப்பின் கோட்டு வரைபடம்",
          statScore:"வைத்திருப்பவர்களின் மொத்த மதிப்பெண்",
          statScoreSub:"அனைத்து வைத்திருப்பவர்களின் இருப்பு-நாட்கள் ஒன்றாக (1 $rkuSOL = நாளுக்கு 1 புள்ளி), ஆன்-செயின் விநியோக வரலாற்றிலிருந்து. நேரடியாக வளர்கிறது.",
          liveBadge:"நேரடி",
        },
        te: {
          snapBadge:"స్నాప్‌షాట్ · 25 నవం 2026",
          footerSnap:"స్నాప్‌షాట్ · 25 నవం 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · స్టేకింగ్ లెడ్జర్",
          langLabel:"భాష",
          kicker:"Raiku · Solana లో లిక్విడ్ స్టేకింగ్",
          heroTitle:"Raiku తో స్టేక్ చేసిన ప్రతి SOL, అందరి ముందు.",
          heroSub:"$rkuSOL అనేది Raiku యొక్క లిక్విడ్ స్టేకింగ్ టోకెన్. ఈ పబ్లిక్ పేజీ దాని వెనుక ఎంత SOL స్టేక్ చేయబడింది, పూల్ విలువ ఎంత, ఎన్ని వాలెట్లు దానిని కలిగి ఉన్నాయి, ప్రారంభం నుండి మొత్తం ఎలా కదిలింది అనేది ట్రాక్ చేస్తుంది — అన్నీ పబ్లిక్, ధృవీకరించదగిన మూలాల నుండి.",
          statStaked:"మొత్తం స్టేక్ చేసిన SOL",
          heroFigSub:"Raiku యొక్క వాలిడేటర్ పూల్ ద్వారా స్టేక్ చేయబడి $rkuSOL తో సూచించబడుతుంది — Solana DeFi అంతటా లిక్విడ్‌గా ఉంటూనే సంపాదించే టోకెన్.",
          statTvl:"మొత్తం లాక్ చేసిన విలువ",
          statTvlSub:"స్టేక్ పూల్ యొక్క అమెరికన్ డాలర్ విలువ (DefiLlama).",
          statHolders:"మొత్తం హోల్డర్లు",
          statHoldersSub:"$rkuSOL కలిగి ఉన్న వాలెట్లు (Phantom).",
          statSupply:"$rkuSOL సరఫరా",
          statSupplySub:"చెలామణిలో ఉన్న టోకెన్లు (Phantom).",
          statApy:"స్టేకింగ్ APY",
          statApySub:"చివరి 10 ఎపోక్‌లలో సాధించిన దిగుబడి (Sanctum).",
          statRate:"మార్పిడి రేటు",
          statRateSub:"1 $rkuSOL కు SOL, స్టేక్ ÷ సరఫరా నుండి.",
          statPrice:"$rkuSOL ధర",
          statPriceSub:"TVL ÷ సరఫరా నుండి (DefiLlama, Phantom).",
          chartTitle:"స్టేకింగ్ పురోగతి",
          chartTag:"TVL · USD · రోజువారీ",
          chartIntro:"DefiLlama 19 సెప్టెంబర్ 2026 న Raiku Staked SOL ను ట్రాక్ చేయడం ప్రారంభించినప్పటి నుండి, పూల్ యొక్క మొత్తం లాక్ చేసిన విలువ, రోజువారీగా.",
          range30:"చివరి 30 రోజులు",
          rangeAll:"అన్ని కాలాలు",
          chg30Label:"30-రోజుల మార్పు",
          chg7Label:"7-రోజుల మార్పు",
          athNow:"ఇప్పుడు",
          athOf:"అన్ని కాలాల గరిష్ఠంలో",
          athHigh:"అన్ని కాలాల గరిష్ఠం",
          pointsTitle:"హోల్డర్ పాయింట్లు",
          pointsTag:"ఫార్మింగ్ · స్థితి",
          pointsStatusTitle:"ఇంకా అధికారిక పాయింట్ల కార్యక్రమం లేదు",
          pointsStatusBody:"ఈ స్నాప్‌షాట్ నాటికి, Raiku $rkuSOL హోల్డర్ల కోసం ఎటువంటి పబ్లిక్ పాయింట్ల కార్యక్రమాన్ని నడపడం లేదు, ఎటువంటి పాయింట్ల మొత్తం అధికారికంగా ఎక్కడా ప్రచురించబడలేదు. హోల్డర్లు నేడు సంపాదించేది దిగుబడి: పైన ఉన్న APY, పెరుగుతున్న $rkuSOL మార్పిడి రేటు ద్వారా చెల్లించబడుతుంది. Raiku పాయింట్ల కార్యక్రమాన్ని ప్రకటిస్తే, అది ముందుగా Raiku యొక్క అధికారిక ఛానళ్లలో కనిపిస్తుంది — ఏదైనా అనధికారిక పాయింట్ల వాదనను జాగ్రత్తగా చూడండి.",
          trackerTitle:"మీ స్వంత పాయింట్ల లాగ్",
          trackerNote:"$rkuSOL కార్యాచరణను ప్రతిఫలించే ప్లాట్‌ఫారమ్‌లలో పాయింట్లు ఫార్మ్ చేస్తున్నారా? ఇక్కడ నడుస్తున్న లెక్కను ఉంచండి. ఎంట్రీలు ఈ పేజీ తెరిచి ఉన్నంత వరకే ఉంటాయి — ఏదీ నిల్వ చేయబడదు లేదా ఎక్కడికీ పంపబడదు.",
          platformLabel:"ప్లాట్‌ఫారమ్",
          pointsLabel:"పాయింట్లు",
          noteLabel:"గమనిక (ఐచ్ఛికం)",
          addBtn:"ఎంట్రీ జోడించు",
          optOther:"ఇతర",
          emptyLog:"ఇంకా ఎంట్రీలు లేవు.",
          totalPoints:"మొత్తం లాగ్ చేసిన పాయింట్లు",
          deleteLabel:"తొలగించు",
          aboutTitle:"దిగుబడి ఎక్కడి నుండి వస్తుంది",
          aboutTag:"$rkuSOL · ఆదాయం",
          aboutIntro:"సాంప్రదాయ లిక్విడ్ స్టేకింగ్ టోకెన్ ద్రవ్యోల్బణ బహుమతుల నుండి, గరిష్ఠంగా MEV నుండి సంపాదిస్తుంది. $rkuSOL దానిపై మూడవ మూలాన్ని జోడిస్తుంది: Raiku యొక్క బ్లాక్‌స్పేస్ సమన్వయ వేలం ఆదాయం.",
          earn1T:"స్టేకింగ్ బహుమతులు",
          earn1B:"Raiku యొక్క వాలిడేటర్‌తో స్టేక్ చేసిన SOL, Solana నెట్‌వర్క్ యొక్క ద్రవ్యోల్బణ బహుమతులను సంపాదిస్తుంది. వాలిడేటర్ 0% కమిషన్ మరియు 0% MEV కమిషన్ తీసుకుంటుంది, కాబట్టి బహుమతులు పూర్తిగా స్టేకర్లకు వెళ్తాయి.",
          earn2T:"MEV",
          earn2B:"బ్లాక్‌లను ఉత్పత్తి చేసేటప్పుడు వాలిడేటర్ పట్టుకునే గరిష్ఠ వెలికితీయదగిన విలువ పూల్‌తో పంచుకోబడుతుంది, కాలక్రమేణా $rkuSOL మార్పిడి రేటును పెంచుతుంది.",
          earn3T:"వేలం ఆదాయం",
          earn3B:"Raiku హామీ ఇచ్చిన బ్లాక్‌స్పేస్‌ను Ahead-of-Time (AOT) మరియు Just-in-Time (JIT) వేలాల ద్వారా ఖచ్చితమైన చేరిక అవసరమైన ట్రేడింగ్ సంస్థలకు విక్రయిస్తుంది. ఆ సమన్వయ ఆదాయం $rkuSOL హోల్డర్లకు తిరిగి వెళ్తుంది — Solana LST కు మొదటిసారి.",
          howTitle:"మూడు దశల్లో స్టేక్ చేయండి",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com తెరిచి Phantom లేదా Solflare వంటి Solana వాలెట్‌ను కనెక్ట్ చేయండి.",
          step2:"స్టేక్ చేయడానికి SOL మొత్తాన్ని నమోదు చేసి నిర్ధారించండి. బదులుగా ఆ రోజు మార్పిడి రేటుతో $rkuSOL పొందుతారు.",
          step3:"సంపాదించడానికి $rkuSOL ను ఉంచండి, Solana DeFi అంతటా ఉపయోగించండి, లేదా అదే పేజీ నుండి ఎప్పుడైనా SOL కు తిరిగి మార్చండి.",
          stakeBtn:"stake.raiku.com లో స్టేక్ చేయండి",
          sourcesTitle:"మూలాలు",
          srcLlama:"నేటి TVL మరియు అన్ని కాలాల గరిష్ఠంతో సహా పూర్తి రోజువారీ TVL చరిత్ర.",
          srcPhantom:"$rkuSOL మింట్ యొక్క హోల్డర్ లెక్క మరియు చెలామణి సరఫరా.",
          srcSanctum:"చివరి 10 ఎపోక్‌లలో $rkuSOL కోసం సాధించిన APY.",
          srcRaiku:"Raiku యొక్క అధికారిక స్టేకింగ్ పేజీ — మొత్తం స్టేక్ చేసిన SOL మరియు లైవ్ మార్పిడి రేటు.",
          srcCompass:"వాలిడేటర్ ప్రొఫైల్: కమిషన్, అప్‌టైమ్ మరియు పనితీరు.",
          srcBrandName:"బ్రాండ్",
          srcBrand:"ఈ పేజీ యొక్క రంగులు మరియు టైప్ Raiku యొక్క అధికారిక బ్రాండ్ కిట్‌ను అనుసరిస్తాయి: Paper, Ink మరియు Geist.",
          footerLeft:"ఒక స్వతంత్ర కమ్యూనిటీ డాష్‌బోర్డ్. Raiku తో అనుబంధం లేదు.",
          chartAria:"అమెరికన్ డాలర్లలో $rkuSOL మొత్తం లాక్ చేసిన విలువ యొక్క లైన్ చార్ట్",
          statScore:"హోల్డర్ల మొత్తం స్కోరు",
          statScoreSub:"అన్ని హోల్డర్ల బ్యాలెన్స్-రోజులు కలిపి (1 $rkuSOL = రోజుకు 1 పాయింట్), ఆన్-చైన్ సరఫరా చరిత్ర నుండి. లైవ్‌గా పెరుగుతుంది.",
          liveBadge:"లైవ్",
        },
        mr: {
          snapBadge:"स्नॅपशॉट · 25 नोव्हें 2026",
          footerSnap:"स्नॅपशॉट · 25 नोव्हें 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · स्टेकिंग लेजर",
          langLabel:"भाषा",
          kicker:"Raiku · Solana वर लिक्विड स्टेकिंग",
          heroTitle:"Raiku सह स्टेक केलेला प्रत्येक SOL, सर्वांसमोर.",
          heroSub:"$rkuSOL हे Raiku चे लिक्विड स्टेकिंग टोकन आहे. हे सार्वजनिक पृष्ठ त्यामागे किती SOL स्टेक आहे, पूल किती मूल्याचा आहे, किती वॉलेट ते धरतात आणि लॉन्चपासून एकूण कसा हलला हे ट्रॅक करते — सर्व सार्वजनिक, तपासण्यायोग्य स्रोतांतून.",
          statStaked:"एकूण स्टेक केलेला SOL",
          heroFigSub:"Raiku च्या व्हॅलिडेटर पूलद्वारे स्टेक केलेला आणि $rkuSOL द्वारे दर्शविला जातो — Solana DeFi मध्ये लिक्विड राहून कमावत राहणारे टोकन.",
          statTvl:"एकूण लॉक केलेले मूल्य",
          statTvlSub:"स्टेक पूलचे अमेरिकन डॉलर मूल्य (DefiLlama).",
          statHolders:"एकूण धारक",
          statHoldersSub:"$rkuSOL धरणारे वॉलेट (Phantom).",
          statSupply:"$rkuSOL पुरवठा",
          statSupplySub:"चलनातील टोकन (Phantom).",
          statApy:"स्टेकिंग APY",
          statApySub:"मागील 10 युगांत मिळालेले उत्पन्न (Sanctum).",
          statRate:"विनिमय दर",
          statRateSub:"1 $rkuSOL साठी SOL, स्टेक ÷ पुरवठ्यावरून.",
          statPrice:"$rkuSOL किंमत",
          statPriceSub:"TVL ÷ पुरवठ्यावरून (DefiLlama, Phantom).",
          chartTitle:"स्टेकिंग प्रगती",
          chartTag:"TVL · USD · दैनिक",
          chartIntro:"DefiLlama ने 19 सप्टेंबर 2026 रोजी Raiku Staked SOL ट्रॅक करायला सुरुवात केल्यापासून, पूलचे एकूण लॉक केलेले मूल्य, दिवसेंदिवस.",
          range30:"मागील 30 दिवस",
          rangeAll:"सर्व काळ",
          chg30Label:"30-दिवस बदल",
          chg7Label:"7-दिवस बदल",
          athNow:"आता",
          athOf:"सर्वकालीन उच्चांकाच्या",
          athHigh:"सर्वकालीन उच्चांक",
          pointsTitle:"धारक पॉइंट",
          pointsTag:"फार्मिंग · स्थिती",
          pointsStatusTitle:"अजून अधिकृत पॉइंट कार्यक्रम नाही",
          pointsStatusBody:"या स्नॅपशॉटपर्यंत, Raiku $rkuSOL धारकांसाठी कोणताही सार्वजनिक पॉइंट कार्यक्रम चालवत नाही, आणि कोणतेही पॉइंट एकूण अधिकृतपणे कुठेही प्रकाशित होत नाही. धारक आज जे कमावतात ते उत्पन्न आहे: वरील APY, जे वाढत्या $rkuSOL विनिमय दराद्वारे दिले जाते. Raiku ने पॉइंट कार्यक्रम जाहीर केला तर तो आधी Raiku च्या अधिकृत चॅनेलवर दिसेल — कोणत्याही अनधिकृत पॉइंट दाव्याकडे सावधगिरीने पहा.",
          trackerTitle:"तुमचा स्वतःचा पॉइंट लॉग",
          trackerNote:"$rkuSOL क्रियाकलापाला बक्षीस देणाऱ्या प्लॅटफॉर्मवर पॉइंट फार्म करत आहात? येथे चालू मोजणी ठेवा. नोंदी हे पृष्ठ उघडे असेपर्यंतच राहतात — काहीही जतन केले जात नाही किंवा कुठेही पाठवले जात नाही.",
          platformLabel:"प्लॅटफॉर्म",
          pointsLabel:"पॉइंट",
          noteLabel:"टीप (ऐच्छिक)",
          addBtn:"नोंद जोडा",
          optOther:"इतर",
          emptyLog:"अजून नोंदी नाहीत.",
          totalPoints:"एकूण नोंदवलेले पॉइंट",
          deleteLabel:"हटवा",
          aboutTitle:"उत्पन्न कुठून येते",
          aboutTag:"$rkuSOL · कमाई",
          aboutIntro:"पारंपरिक लिक्विड स्टेकिंग टोकन चलनवाढ बक्षिसांतून आणि जास्तीत जास्त MEV मधून कमावते. $rkuSOL त्यावर तिसरा स्रोत जोडते: Raiku च्या ब्लॉकस्पेस समन्वय लिलावांचे उत्पन्न.",
          earn1T:"स्टेकिंग बक्षिसे",
          earn1B:"Raiku च्या व्हॅलिडेटरसह स्टेक केलेला SOL, Solana नेटवर्कची चलनवाढ बक्षिसे कमावतो. व्हॅलिडेटर 0% कमिशन आणि 0% MEV कमिशन घेतो, त्यामुळे बक्षिसे पूर्णपणे स्टेकरकडे जातात.",
          earn2T:"MEV",
          earn2B:"ब्लॉक तयार करताना व्हॅलिडेटर जे जास्तीत जास्त काढता येणारे मूल्य पकडतो ते पूलशी सामायिक केले जाते, ज्यामुळे कालांतराने $rkuSOL विनिमय दर वाढतो.",
          earn3T:"लिलाव उत्पन्न",
          earn3B:"Raiku हमी दिलेले ब्लॉकस्पेस Ahead-of-Time (AOT) आणि Just-in-Time (JIT) लिलावांद्वारे निश्चित समावेश हवा असलेल्या ट्रेडिंग कंपन्यांना विकतो. ते समन्वय उत्पन्न $rkuSOL धारकांकडे परत जाते — Solana LST साठी पहिल्यांदाच.",
          howTitle:"तीन पायऱ्यांत स्टेक करा",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com उघडा आणि Phantom किंवा Solflare सारखे Solana वॉलेट जोडा.",
          step2:"स्टेक करण्यासाठी SOL रक्कम टाका आणि पुष्टी करा. बदल्यात तुम्हाला त्या दिवसाच्या विनिमय दराने $rkuSOL मिळतो.",
          step3:"कमावण्यासाठी $rkuSOL धरा, Solana DeFi मध्ये वापरा, किंवा त्याच पृष्ठावरून कधीही SOL मध्ये परत बदला.",
          stakeBtn:"stake.raiku.com वर स्टेक करा",
          sourcesTitle:"स्रोत",
          srcLlama:"आजचे TVL आणि सर्वकालीन उच्चांकासह संपूर्ण दैनिक TVL इतिहास.",
          srcPhantom:"$rkuSOL मिंटची धारक संख्या आणि चलनातील पुरवठा.",
          srcSanctum:"मागील 10 युगांत $rkuSOL साठी मिळालेले APY.",
          srcRaiku:"Raiku चे अधिकृत स्टेकिंग पृष्ठ — एकूण स्टेक केलेला SOL आणि थेट विनिमय दर.",
          srcCompass:"व्हॅलिडेटर प्रोफाइल: कमिशन, अपटाइम आणि कामगिरी.",
          srcBrandName:"ब्रँड",
          srcBrand:"या पृष्ठाचे रंग आणि टाइप Raiku च्या अधिकृत ब्रँड किटचे पालन करतात: Paper, Ink आणि Geist.",
          footerLeft:"एक स्वतंत्र समुदाय डॅशबोर्ड. Raiku शी संलग्न नाही.",
          chartAria:"अमेरिकन डॉलरमध्ये $rkuSOL एकूण लॉक केलेल्या मूल्याचा रेषा आलेख",
          statScore:"धारकांचा एकूण स्कोअर",
          statScoreSub:"सर्व धारकांचे शिल्लक-दिवस एकत्र (1 $rkuSOL = दररोज 1 पॉइंट), ऑन-चेन पुरवठा इतिहासातून. थेट वाढतो.",
          liveBadge:"थेट",
        },
        gu: {
          snapBadge:"સ્નેપશોટ · 25 નવે 2026",
          footerSnap:"સ્નેપશોટ · 25 નવે 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · સ્ટેકિંગ લેજર",
          langLabel:"ભાષા",
          kicker:"Raiku · Solana પર લિક્વિડ સ્ટેકિંગ",
          heroTitle:"Raiku સાથે સ્ટેક કરેલો દરેક SOL, બધાની સામે.",
          heroSub:"$rkuSOL એ Raiku નું લિક્વિડ સ્ટેકિંગ ટોકન છે. આ જાહેર પેજ તેની પાછળ કેટલો SOL સ્ટેક છે, પૂલ કેટલો મૂલ્યવાન છે, કેટલા વૉલેટ તેને ધરાવે છે અને લૉન્ચથી કુલ કેવી રીતે ખસ્યો તે ટ્રૅક કરે છે — બધું જાહેર, ચકાસી શકાય તેવા સ્રોતોમાંથી.",
          statStaked:"કુલ સ્ટેક કરેલો SOL",
          heroFigSub:"Raiku ના વેલિડેટર પૂલ દ્વારા સ્ટેક કરેલો અને $rkuSOL દ્વારા દર્શાવવામાં આવે છે — Solana DeFi માં લિક્વિડ રહીને કમાતું રહેતું ટોકન.",
          statTvl:"કુલ લૉક કરેલું મૂલ્ય",
          statTvlSub:"સ્ટેક પૂલનું અમેરિકન ડૉલર મૂલ્ય (DefiLlama).",
          statHolders:"કુલ ધારકો",
          statHoldersSub:"$rkuSOL ધરાવતા વૉલેટ (Phantom).",
          statSupply:"$rkuSOL પુરવઠો",
          statSupplySub:"ચલણમાં રહેલા ટોકન (Phantom).",
          statApy:"સ્ટેકિંગ APY",
          statApySub:"છેલ્લા 10 યુગમાં પ્રાપ્ત થયેલી ઉપજ (Sanctum).",
          statRate:"વિનિમય દર",
          statRateSub:"1 $rkuSOL માટે SOL, સ્ટેક ÷ પુરવઠામાંથી.",
          statPrice:"$rkuSOL કિંમત",
          statPriceSub:"TVL ÷ પુરવઠામાંથી (DefiLlama, Phantom).",
          chartTitle:"સ્ટેકિંગ પ્રગતિ",
          chartTag:"TVL · USD · દૈનિક",
          chartIntro:"DefiLlama એ 19 સપ્ટેમ્બર 2026 ના રોજ Raiku Staked SOL ટ્રૅક કરવાનું શરૂ કર્યું ત્યારથી, પૂલનું કુલ લૉક કરેલું મૂલ્ય, દિવસે દિવસે.",
          range30:"છેલ્લા 30 દિવસ",
          rangeAll:"બધો સમય",
          chg30Label:"30-દિવસનો ફેરફાર",
          chg7Label:"7-દિવસનો ફેરફાર",
          athNow:"હવે",
          athOf:"સર્વકાલીન ઊંચાઈના",
          athHigh:"સર્વકાલીન ઊંચાઈ",
          pointsTitle:"ધારક પૉઇન્ટ",
          pointsTag:"ફાર્મિંગ · સ્થિતિ",
          pointsStatusTitle:"હજુ કોઈ સત્તાવાર પૉઇન્ટ કાર્યક્રમ નથી",
          pointsStatusBody:"આ સ્નેપશોટ સુધી, Raiku $rkuSOL ધારકો માટે કોઈ જાહેર પૉઇન્ટ કાર્યક્રમ ચલાવતું નથી, અને કોઈ પૉઇન્ટ કુલ સત્તાવાર રીતે ક્યાંય પ્રકાશિત થતો નથી. ધારકો આજે જે કમાય છે તે ઉપજ છે: ઉપરનું APY, જે વધતા $rkuSOL વિનિમય દર દ્વારા ચૂકવવામાં આવે છે. જો Raiku પૉઇન્ટ કાર્યક્રમની જાહેરાત કરે, તો તે પહેલા Raiku ની સત્તાવાર ચેનલો પર દેખાશે — કોઈપણ બિનસત્તાવાર પૉઇન્ટ દાવાને સાવધાનીથી જુઓ.",
          trackerTitle:"તમારો પોતાનો પૉઇન્ટ લૉગ",
          trackerNote:"$rkuSOL પ્રવૃત્તિને ઇનામ આપતા પ્લેટફોર્મ પર પૉઇન્ટ ફાર્મ કરો છો? અહીં ચાલુ ગણતરી રાખો. એન્ટ્રીઓ આ પેજ ખુલ્લું હોય ત્યાં સુધી જ રહે છે — કંઈ સંગ્રહિત થતું નથી કે ક્યાંય મોકલાતું નથી.",
          platformLabel:"પ્લેટફોર્મ",
          pointsLabel:"પૉઇન્ટ",
          noteLabel:"નોંધ (વૈકલ્પિક)",
          addBtn:"એન્ટ્રી ઉમેરો",
          optOther:"અન્ય",
          emptyLog:"હજુ કોઈ એન્ટ્રી નથી.",
          totalPoints:"કુલ નોંધાયેલા પૉઇન્ટ",
          deleteLabel:"કાઢી નાખો",
          aboutTitle:"ઉપજ ક્યાંથી આવે છે",
          aboutTag:"$rkuSOL · કમાણી",
          aboutIntro:"પરંપરાગત લિક્વિડ સ્ટેકિંગ ટોકન ફુગાવાના ઇનામોમાંથી અને વધુમાં વધુ MEV માંથી કમાય છે. $rkuSOL તેના પર ત્રીજો સ્રોત ઉમેરે છે: Raiku ના બ્લૉકસ્પેસ સંકલન હરાજીની આવક.",
          earn1T:"સ્ટેકિંગ ઇનામો",
          earn1B:"Raiku ના વેલિડેટર સાથે સ્ટેક કરેલો SOL, Solana નેટવર્કના ફુગાવાના ઇનામો કમાય છે. વેલિડેટર 0% કમિશન અને 0% MEV કમિશન લે છે, તેથી ઇનામો સંપૂર્ણપણે સ્ટેકર્સને જાય છે.",
          earn2T:"MEV",
          earn2B:"બ્લૉક બનાવતી વખતે વેલિડેટર જે મહત્તમ કાઢી શકાય તેવું મૂલ્ય પકડે છે તે પૂલ સાથે વહેંચવામાં આવે છે, જેથી સમય જતાં $rkuSOL વિનિમય દર વધે છે.",
          earn3T:"હરાજી આવક",
          earn3B:"Raiku ગેરંટીવાળું બ્લૉકસ્પેસ Ahead-of-Time (AOT) અને Just-in-Time (JIT) હરાજી દ્વારા નિશ્ચિત સમાવેશ જોઈતા ટ્રેડિંગ કંપનીઓને વેચે છે. તે સંકલન આવક $rkuSOL ધારકોને પાછી જાય છે — Solana LST માટે પહેલી વાર.",
          howTitle:"ત્રણ પગલામાં સ્ટેક કરો",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com ખોલો અને Phantom અથવા Solflare જેવું Solana વૉલેટ જોડો.",
          step2:"સ્ટેક કરવા માટે SOL રકમ નાખો અને પુષ્ટિ કરો. બદલામાં તમને તે દિવસના વિનિમય દરે $rkuSOL મળે છે.",
          step3:"કમાવા માટે $rkuSOL ધરાવો, Solana DeFi માં વાપરો, અથવા તે જ પેજ પરથી ગમે ત્યારે SOL માં પાછું બદલો.",
          stakeBtn:"stake.raiku.com પર સ્ટેક કરો",
          sourcesTitle:"સ્રોતો",
          srcLlama:"આજનું TVL અને સર્વકાલીન ઊંચાઈ સહિત સંપૂર્ણ દૈનિક TVL ઇતિહાસ.",
          srcPhantom:"$rkuSOL મિન્ટની ધારક સંખ્યા અને ચલણમાં પુરવઠો.",
          srcSanctum:"છેલ્લા 10 યુગમાં $rkuSOL માટે પ્રાપ્ત APY.",
          srcRaiku:"Raiku નું સત્તાવાર સ્ટેકિંગ પેજ — કુલ સ્ટેક કરેલો SOL અને લાઇવ વિનિમય દર.",
          srcCompass:"વેલિડેટર પ્રોફાઇલ: કમિશન, અપટાઇમ અને કામગીરી.",
          srcBrandName:"બ્રાન્ડ",
          srcBrand:"આ પેજના રંગો અને ટાઇપ Raiku ની સત્તાવાર બ્રાન્ડ કિટને અનુસરે છે: Paper, Ink અને Geist.",
          footerLeft:"એક સ્વતંત્ર સમુદાય ડૅશબોર્ડ. Raiku સાથે સંકળાયેલું નથી.",
          chartAria:"અમેરિકન ડૉલરમાં $rkuSOL કુલ લૉક કરેલા મૂલ્યનો રેખા ચાર્ટ",
          statScore:"ધારકોનો કુલ સ્કોર",
          statScoreSub:"બધા ધારકોના બેલેન્સ-દિવસો એકસાથે (1 $rkuSOL = દરરોજ 1 પૉઇન્ટ), ઑન-ચેઇન પુરવઠા ઇતિહાસમાંથી. લાઇવ વધે છે.",
          liveBadge:"લાઇવ",
        },
        kn: {
          snapBadge:"ಸ್ನ್ಯಾಪ್‌ಶಾಟ್ · 25 ನವೆಂ 2026",
          footerSnap:"ಸ್ನ್ಯಾಪ್‌ಶಾಟ್ · 25 ನವೆಂ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ಸ್ಟೇಕಿಂಗ್ ಲೆಡ್ಜರ್",
          langLabel:"ಭಾಷೆ",
          kicker:"Raiku · Solana ನಲ್ಲಿ ಲಿಕ್ವಿಡ್ ಸ್ಟೇಕಿಂಗ್",
          heroTitle:"Raiku ಜೊತೆ ಸ್ಟೇಕ್ ಮಾಡಿದ ಪ್ರತಿ SOL, ಎಲ್ಲರ ಮುಂದೆ.",
          heroSub:"$rkuSOL ಎಂಬುದು Raiku ನ ಲಿಕ್ವಿಡ್ ಸ್ಟೇಕಿಂಗ್ ಟೋಕನ್. ಈ ಸಾರ್ವಜನಿಕ ಪುಟವು ಅದರ ಹಿಂದೆ ಎಷ್ಟು SOL ಸ್ಟೇಕ್ ಆಗಿದೆ, ಪೂಲ್ ಎಷ್ಟು ಮೌಲ್ಯದ್ದು, ಎಷ್ಟು ವಾಲೆಟ್‌ಗಳು ಅದನ್ನು ಹೊಂದಿವೆ ಮತ್ತು ಪ್ರಾರಂಭದಿಂದ ಒಟ್ಟು ಹೇಗೆ ಚಲಿಸಿತು ಎಂಬುದನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತದೆ — ಎಲ್ಲವೂ ಸಾರ್ವಜನಿಕ, ಪರಿಶೀಲಿಸಬಹುದಾದ ಮೂಲಗಳಿಂದ.",
          statStaked:"ಒಟ್ಟು ಸ್ಟೇಕ್ ಮಾಡಿದ SOL",
          heroFigSub:"Raiku ನ ವ್ಯಾಲಿಡೇಟರ್ ಪೂಲ್ ಮೂಲಕ ಸ್ಟೇಕ್ ಮಾಡಲಾಗಿದ್ದು $rkuSOL ನಿಂದ ಪ್ರತಿನಿಧಿಸಲಾಗುತ್ತದೆ — Solana DeFi ನಲ್ಲಿ ಲಿಕ್ವಿಡ್ ಆಗಿದ್ದುಕೊಂಡೇ ಗಳಿಸುವ ಟೋಕನ್.",
          statTvl:"ಒಟ್ಟು ಲಾಕ್ ಮಾಡಿದ ಮೌಲ್ಯ",
          statTvlSub:"ಸ್ಟೇಕ್ ಪೂಲ್‌ನ ಅಮೆರಿಕನ್ ಡಾಲರ್ ಮೌಲ್ಯ (DefiLlama).",
          statHolders:"ಒಟ್ಟು ಹೊಂದಿರುವವರು",
          statHoldersSub:"$rkuSOL ಹೊಂದಿರುವ ವಾಲೆಟ್‌ಗಳು (Phantom).",
          statSupply:"$rkuSOL ಪೂರೈಕೆ",
          statSupplySub:"ಚಲಾವಣೆಯಲ್ಲಿರುವ ಟೋಕನ್‌ಗಳು (Phantom).",
          statApy:"ಸ್ಟೇಕಿಂಗ್ APY",
          statApySub:"ಕೊನೆಯ 10 ಯುಗಗಳಲ್ಲಿ ಸಾಧಿಸಿದ ಇಳುವರಿ (Sanctum).",
          statRate:"ವಿನಿಮಯ ದರ",
          statRateSub:"1 $rkuSOL ಗೆ SOL, ಸ್ಟೇಕ್ ÷ ಪೂರೈಕೆಯಿಂದ.",
          statPrice:"$rkuSOL ಬೆಲೆ",
          statPriceSub:"TVL ÷ ಪೂರೈಕೆಯಿಂದ (DefiLlama, Phantom).",
          chartTitle:"ಸ್ಟೇಕಿಂಗ್ ಪ್ರಗತಿ",
          chartTag:"TVL · USD · ದೈನಂದಿನ",
          chartIntro:"DefiLlama 19 ಸೆಪ್ಟೆಂಬರ್ 2026 ರಂದು Raiku Staked SOL ಅನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿದಾಗಿನಿಂದ, ಪೂಲ್‌ನ ಒಟ್ಟು ಲಾಕ್ ಮಾಡಿದ ಮೌಲ್ಯ, ದಿನದಿಂದ ದಿನಕ್ಕೆ.",
          range30:"ಕೊನೆಯ 30 ದಿನಗಳು",
          rangeAll:"ಎಲ್ಲಾ ಸಮಯ",
          chg30Label:"30-ದಿನದ ಬದಲಾವಣೆ",
          chg7Label:"7-ದಿನದ ಬದಲಾವಣೆ",
          athNow:"ಈಗ",
          athOf:"ಎಲ್ಲಾ ಕಾಲದ ಗರಿಷ್ಠದ",
          athHigh:"ಎಲ್ಲಾ ಕಾಲದ ಗರಿಷ್ಠ",
          pointsTitle:"ಹೊಂದಿರುವವರ ಪಾಯಿಂಟ್‌ಗಳು",
          pointsTag:"ಫಾರ್ಮಿಂಗ್ · ಸ್ಥಿತಿ",
          pointsStatusTitle:"ಇನ್ನೂ ಅಧಿಕೃತ ಪಾಯಿಂಟ್ ಕಾರ್ಯಕ್ರಮವಿಲ್ಲ",
          pointsStatusBody:"ಈ ಸ್ನ್ಯಾಪ್‌ಶಾಟ್‌ನಂತೆ, Raiku $rkuSOL ಹೊಂದಿರುವವರಿಗಾಗಿ ಯಾವುದೇ ಸಾರ್ವಜನಿಕ ಪಾಯಿಂಟ್ ಕಾರ್ಯಕ್ರಮವನ್ನು ನಡೆಸುತ್ತಿಲ್ಲ, ಮತ್ತು ಯಾವುದೇ ಪಾಯಿಂಟ್ ಒಟ್ಟು ಅಧಿಕೃತವಾಗಿ ಎಲ್ಲಿಯೂ ಪ್ರಕಟವಾಗಿಲ್ಲ. ಹೊಂದಿರುವವರು ಇಂದು ಗಳಿಸುವುದು ಇಳುವರಿ: ಮೇಲಿನ APY, ಹೆಚ್ಚುತ್ತಿರುವ $rkuSOL ವಿನಿಮಯ ದರದ ಮೂಲಕ ಪಾವತಿಸಲಾಗುತ್ತದೆ. Raiku ಪಾಯಿಂಟ್ ಕಾರ್ಯಕ್ರಮವನ್ನು ಘೋಷಿಸಿದರೆ, ಅದು ಮೊದಲು Raiku ನ ಅಧಿಕೃತ ಚಾನೆಲ್‌ಗಳಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆ — ಯಾವುದೇ ಅನಧಿಕೃತ ಪಾಯಿಂಟ್ ಹಕ್ಕನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ನೋಡಿ.",
          trackerTitle:"ನಿಮ್ಮ ಸ್ವಂತ ಪಾಯಿಂಟ್ ಲಾಗ್",
          trackerNote:"$rkuSOL ಚಟುವಟಿಕೆಯನ್ನು ಬಹುಮಾನಿಸುವ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳಲ್ಲಿ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಫಾರ್ಮ್ ಮಾಡುತ್ತಿದ್ದೀರಾ? ಇಲ್ಲಿ ನಡೆಯುತ್ತಿರುವ ಲೆಕ್ಕವನ್ನು ಇಡಿ. ನಮೂದುಗಳು ಈ ಪುಟ ತೆರೆದಿರುವವರೆಗೆ ಮಾತ್ರ ಇರುತ್ತವೆ — ಏನೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ ಅಥವಾ ಎಲ್ಲಿಯೂ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.",
          platformLabel:"ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
          pointsLabel:"ಪಾಯಿಂಟ್‌ಗಳು",
          noteLabel:"ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)",
          addBtn:"ನಮೂದು ಸೇರಿಸಿ",
          optOther:"ಇತರ",
          emptyLog:"ಇನ್ನೂ ನಮೂದುಗಳಿಲ್ಲ.",
          totalPoints:"ಒಟ್ಟು ಲಾಗ್ ಮಾಡಿದ ಪಾಯಿಂಟ್‌ಗಳು",
          deleteLabel:"ಅಳಿಸಿ",
          aboutTitle:"ಇಳುವರಿ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ",
          aboutTag:"$rkuSOL · ಆದಾಯ",
          aboutIntro:"ಸಾಂಪ್ರದಾಯಿಕ ಲಿಕ್ವಿಡ್ ಸ್ಟೇಕಿಂಗ್ ಟೋಕನ್ ಹಣದುಬ್ಬರ ಬಹುಮಾನಗಳಿಂದ ಮತ್ತು ಹೆಚ್ಚೆಂದರೆ MEV ನಿಂದ ಗಳಿಸುತ್ತದೆ. $rkuSOL ಅದರ ಮೇಲೆ ಮೂರನೇ ಮೂಲವನ್ನು ಸೇರಿಸುತ್ತದೆ: Raiku ನ ಬ್ಲಾಕ್‌ಸ್ಪೇಸ್ ಸಮನ್ವಯ ಹರಾಜು ಆದಾಯ.",
          earn1T:"ಸ್ಟೇಕಿಂಗ್ ಬಹುಮಾನಗಳು",
          earn1B:"Raiku ನ ವ್ಯಾಲಿಡೇಟರ್ ಜೊತೆ ಸ್ಟೇಕ್ ಮಾಡಿದ SOL, Solana ನೆಟ್‌ವರ್ಕ್‌ನ ಹಣದುಬ್ಬರ ಬಹುಮಾನಗಳನ್ನು ಗಳಿಸುತ್ತದೆ. ವ್ಯಾಲಿಡೇಟರ್ 0% ಕಮಿಷನ್ ಮತ್ತು 0% MEV ಕಮಿಷನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಹುಮಾನಗಳು ಸಂಪೂರ್ಣವಾಗಿ ಸ್ಟೇಕರ್‌ಗಳಿಗೆ ಹೋಗುತ್ತವೆ.",
          earn2T:"MEV",
          earn2B:"ಬ್ಲಾಕ್‌ಗಳನ್ನು ಉತ್ಪಾದಿಸುವಾಗ ವ್ಯಾಲಿಡೇಟರ್ ಹಿಡಿಯುವ ಗರಿಷ್ಠ ತೆಗೆಯಬಹುದಾದ ಮೌಲ್ಯವನ್ನು ಪೂಲ್‌ನೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ, ಕಾಲಾನಂತರದಲ್ಲಿ $rkuSOL ವಿನಿಮಯ ದರವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          earn3T:"ಹರಾಜು ಆದಾಯ",
          earn3B:"Raiku ಖಾತರಿಯ ಬ್ಲಾಕ್‌ಸ್ಪೇಸ್ ಅನ್ನು Ahead-of-Time (AOT) ಮತ್ತು Just-in-Time (JIT) ಹರಾಜುಗಳ ಮೂಲಕ ಖಚಿತ ಸೇರ್ಪಡೆ ಬೇಕಾದ ಟ್ರೇಡಿಂಗ್ ಸಂಸ್ಥೆಗಳಿಗೆ ಮಾರುತ್ತದೆ. ಆ ಸಮನ್ವಯ ಆದಾಯ $rkuSOL ಹೊಂದಿರುವವರಿಗೆ ಹಿಂತಿರುಗುತ್ತದೆ — Solana LST ಗೆ ಮೊದಲ ಬಾರಿಗೆ.",
          howTitle:"ಮೂರು ಹಂತಗಳಲ್ಲಿ ಸ್ಟೇಕ್ ಮಾಡಿ",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com ತೆರೆದು Phantom ಅಥವಾ Solflare ನಂತಹ Solana ವಾಲೆಟ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
          step2:"ಸ್ಟೇಕ್ ಮಾಡಲು SOL ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ ದೃಢೀಕರಿಸಿ. ಬದಲಿಗೆ ಆ ದಿನದ ವಿನಿಮಯ ದರದಲ್ಲಿ $rkuSOL ಪಡೆಯುತ್ತೀರಿ.",
          step3:"ಗಳಿಸಲು $rkuSOL ಅನ್ನು ಇಡಿ, Solana DeFi ನಲ್ಲಿ ಬಳಸಿ, ಅಥವಾ ಅದೇ ಪುಟದಿಂದ ಯಾವಾಗ ಬೇಕಾದರೂ SOL ಗೆ ಹಿಂತಿರುಗಿಸಿ.",
          stakeBtn:"stake.raiku.com ನಲ್ಲಿ ಸ್ಟೇಕ್ ಮಾಡಿ",
          sourcesTitle:"ಮೂಲಗಳು",
          srcLlama:"ಇಂದಿನ TVL ಮತ್ತು ಎಲ್ಲಾ ಕಾಲದ ಗರಿಷ್ಠ ಸೇರಿದಂತೆ ಪೂರ್ಣ ದೈನಂದಿನ TVL ಇತಿಹಾಸ.",
          srcPhantom:"$rkuSOL ಮಿಂಟ್‌ನ ಹೊಂದಿರುವವರ ಸಂಖ್ಯೆ ಮತ್ತು ಚಲಾವಣೆಯ ಪೂರೈಕೆ.",
          srcSanctum:"ಕೊನೆಯ 10 ಯುಗಗಳಲ್ಲಿ $rkuSOL ಗಾಗಿ ಸಾಧಿಸಿದ APY.",
          srcRaiku:"Raiku ನ ಅಧಿಕೃತ ಸ್ಟೇಕಿಂಗ್ ಪುಟ — ಒಟ್ಟು ಸ್ಟೇಕ್ ಮಾಡಿದ SOL ಮತ್ತು ಲೈವ್ ವಿನಿಮಯ ದರ.",
          srcCompass:"ವ್ಯಾಲಿಡೇಟರ್ ಪ್ರೊಫೈಲ್: ಕಮಿಷನ್, ಅಪ್‌ಟೈಮ್ ಮತ್ತು ಕಾರ್ಯಕ್ಷಮತೆ.",
          srcBrandName:"ಬ್ರಾಂಡ್",
          srcBrand:"ಈ ಪುಟದ ಬಣ್ಣಗಳು ಮತ್ತು ಟೈಪ್ Raiku ನ ಅಧಿಕೃತ ಬ್ರಾಂಡ್ ಕಿಟ್ ಅನ್ನು ಅನುಸರಿಸುತ್ತದೆ: Paper, Ink ಮತ್ತು Geist.",
          footerLeft:"ಒಂದು ಸ್ವತಂತ್ರ ಸಮುದಾಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್. Raiku ಜೊತೆ ಸಂಬಂಧವಿಲ್ಲ.",
          chartAria:"ಅಮೆರಿಕನ್ ಡಾಲರ್‌ಗಳಲ್ಲಿ $rkuSOL ಒಟ್ಟು ಲಾಕ್ ಮಾಡಿದ ಮೌಲ್ಯದ ರೇಖಾ ಚಾರ್ಟ್",
          statScore:"ಹೊಂದಿರುವವರ ಒಟ್ಟು ಸ್ಕೋರ್",
          statScoreSub:"ಎಲ್ಲಾ ಹೊಂದಿರುವವರ ಬ್ಯಾಲೆನ್ಸ್-ದಿನಗಳು ಒಟ್ಟಿಗೆ (1 $rkuSOL = ದಿನಕ್ಕೆ 1 ಪಾಯಿಂಟ್), ಆನ್-ಚೈನ್ ಪೂರೈಕೆ ಇತಿಹಾಸದಿಂದ. ಲೈವ್ ಆಗಿ ಬೆಳೆಯುತ್ತದೆ.",
          liveBadge:"ಲೈವ್",
        },
        ml: {
          snapBadge:"സ്നാപ്പ്ഷോട്ട് · 25 നവം 2026",
          footerSnap:"സ്നാപ്പ്ഷോട്ട് · 25 നവം 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · സ്റ്റേക്കിംഗ് ലെഡ്ജർ",
          langLabel:"ഭാഷ",
          kicker:"Raiku · Solana-യിൽ ലിക്വിഡ് സ്റ്റേക്കിംഗ്",
          heroTitle:"Raiku-വുമായി സ്റ്റേക്ക് ചെയ്ത ഓരോ SOL-ഉം, എല്ലാവരുടെയും മുന്നിൽ.",
          heroSub:"$rkuSOL എന്നത് Raiku-വിന്റെ ലിക്വിഡ് സ്റ്റേക്കിംഗ് ടോക്കണാണ്. ഈ പൊതു പേജ് അതിന് പിന്നിൽ എത്ര SOL സ്റ്റേക്ക് ചെയ്തിട്ടുണ്ട്, പൂൾ എത്ര മൂല്യമുള്ളതാണ്, എത്ര വാലറ്റുകൾ അത് കൈവശം വച്ചിരിക്കുന്നു, ലോഞ്ച് മുതൽ ആകെ എങ്ങനെ നീങ്ങി എന്നത് ട്രാക്ക് ചെയ്യുന്നു — എല്ലാം പൊതു, പരിശോധിക്കാവുന്ന ഉറവിടങ്ങളിൽ നിന്ന്.",
          statStaked:"ആകെ സ്റ്റേക്ക് ചെയ്ത SOL",
          heroFigSub:"Raiku-വിന്റെ വാലിഡേറ്റർ പൂൾ വഴി സ്റ്റേക്ക് ചെയ്ത് $rkuSOL കൊണ്ട് പ്രതിനിധീകരിക്കുന്നു — Solana DeFi-യിൽ ലിക്വിഡായി തുടർന്നുകൊണ്ട് നേടുന്ന ടോക്കൺ.",
          statTvl:"ആകെ ലോക്ക് ചെയ്ത മൂല്യം",
          statTvlSub:"സ്റ്റേക്ക് പൂളിന്റെ യുഎസ് ഡോളർ മൂല്യം (DefiLlama).",
          statHolders:"ആകെ കൈവശമുള്ളവർ",
          statHoldersSub:"$rkuSOL കൈവശമുള്ള വാലറ്റുകൾ (Phantom).",
          statSupply:"$rkuSOL വിതരണം",
          statSupplySub:"ചംക്രമണത്തിലുള്ള ടോക്കണുകൾ (Phantom).",
          statApy:"സ്റ്റേക്കിംഗ് APY",
          statApySub:"അവസാന 10 യുഗങ്ങളിൽ നേടിയ വിളവ് (Sanctum).",
          statRate:"വിനിമയ നിരക്ക്",
          statRateSub:"1 $rkuSOL-ന് SOL, സ്റ്റേക്ക് ÷ വിതരണത്തിൽ നിന്ന്.",
          statPrice:"$rkuSOL വില",
          statPriceSub:"TVL ÷ വിതരണത്തിൽ നിന്ന് (DefiLlama, Phantom).",
          chartTitle:"സ്റ്റേക്കിംഗ് പുരോഗതി",
          chartTag:"TVL · USD · ദൈനംദിനം",
          chartIntro:"DefiLlama 2026 സെപ്റ്റംബർ 19-ന് Raiku Staked SOL ട്രാക്ക് ചെയ്യാൻ തുടങ്ങിയതുമുതൽ, പൂളിന്റെ ആകെ ലോക്ക് ചെയ്ത മൂല്യം, ദിവസേന.",
          range30:"അവസാന 30 ദിവസം",
          rangeAll:"എല്ലാ കാലവും",
          chg30Label:"30-ദിവസ മാറ്റം",
          chg7Label:"7-ദിവസ മാറ്റം",
          athNow:"ഇപ്പോൾ",
          athOf:"എല്ലാകാലത്തെയും ഉയർന്നതിന്റെ",
          athHigh:"എല്ലാകാലത്തെയും ഉയർന്നത്",
          pointsTitle:"കൈവശമുള്ളവരുടെ പോയിന്റുകൾ",
          pointsTag:"ഫാമിംഗ് · നില",
          pointsStatusTitle:"ഇതുവരെ ഔദ്യോഗിക പോയിന്റ് പരിപാടിയില്ല",
          pointsStatusBody:"ഈ സ്നാപ്പ്ഷോട്ട് വരെ, Raiku $rkuSOL കൈവശമുള്ളവർക്കായി ഒരു പൊതു പോയിന്റ് പരിപാടിയും നടത്തുന്നില്ല, ഒരു പോയിന്റ് ആകെത്തുകയും ഔദ്യോഗികമായി എവിടെയും പ്രസിദ്ധീകരിച്ചിട്ടില്ല. കൈവശമുള്ളവർ ഇന്ന് നേടുന്നത് വിളവാണ്: മുകളിലുള്ള APY, ഉയരുന്ന $rkuSOL വിനിമയ നിരക്ക് വഴി നൽകുന്നു. Raiku ഒരു പോയിന്റ് പരിപാടി പ്രഖ്യാപിച്ചാൽ, അത് ആദ്യം Raiku-വിന്റെ ഔദ്യോഗിക ചാനലുകളിൽ പ്രത്യക്ഷപ്പെടും — ഏതൊരു അനൗദ്യോഗിക പോയിന്റ് അവകാശവാദത്തെയും ജാഗ്രതയോടെ കാണുക.",
          trackerTitle:"നിങ്ങളുടെ സ്വന്തം പോയിന്റ് ലോഗ്",
          trackerNote:"$rkuSOL പ്രവർത്തനത്തെ പ്രതിഫലിപ്പിക്കുന്ന പ്ലാറ്റ്‌ഫോമുകളിൽ പോയിന്റുകൾ ഫാം ചെയ്യുന്നുണ്ടോ? ഇവിടെ ഒരു നടന്നുകൊണ്ടിരിക്കുന്ന കണക്ക് സൂക്ഷിക്കുക. എൻട്രികൾ ഈ പേജ് തുറന്നിരിക്കുന്നിടത്തോളം മാത്രം നിലനിൽക്കും — ഒന്നും സംഭരിക്കപ്പെടുന്നില്ല അല്ലെങ്കിൽ എവിടേക്കും അയക്കപ്പെടുന്നില്ല.",
          platformLabel:"പ്ലാറ്റ്‌ഫോം",
          pointsLabel:"പോയിന്റുകൾ",
          noteLabel:"കുറിപ്പ് (ഐച്ഛികം)",
          addBtn:"എൻട്രി ചേർക്കുക",
          optOther:"മറ്റുള്ളവ",
          emptyLog:"ഇതുവരെ എൻട്രികളില്ല.",
          totalPoints:"ആകെ ലോഗ് ചെയ്ത പോയിന്റുകൾ",
          deleteLabel:"ഇല്ലാതാക്കുക",
          aboutTitle:"വിളവ് എവിടെ നിന്ന് വരുന്നു",
          aboutTag:"$rkuSOL · വരുമാനം",
          aboutIntro:"പരമ്പരാഗത ലിക്വിഡ് സ്റ്റേക്കിംഗ് ടോക്കൺ പണപ്പെരുപ്പ പ്രതിഫലങ്ങളിൽ നിന്നും പരമാവധി MEV-യിൽ നിന്നും നേടുന്നു. $rkuSOL അതിന് മുകളിൽ മൂന്നാമത്തെ ഉറവിടം ചേർക്കുന്നു: Raiku-വിന്റെ ബ്ലോക്ക്‌സ്പേസ് ഏകോപന ലേല വരുമാനം.",
          earn1T:"സ്റ്റേക്കിംഗ് പ്രതിഫലങ്ങൾ",
          earn1B:"Raiku-വിന്റെ വാലിഡേറ്ററുമായി സ്റ്റേക്ക് ചെയ്ത SOL, Solana നെറ്റ്‌വർക്കിന്റെ പണപ്പെരുപ്പ പ്രതിഫലങ്ങൾ നേടുന്നു. വാലിഡേറ്റർ 0% കമ്മീഷനും 0% MEV കമ്മീഷനും എടുക്കുന്നു, അതിനാൽ പ്രതിഫലങ്ങൾ പൂർണ്ണമായും സ്റ്റേക്കർമാർക്ക് പോകുന്നു.",
          earn2T:"MEV",
          earn2B:"ബ്ലോക്കുകൾ നിർമ്മിക്കുമ്പോൾ വാലിഡേറ്റർ പിടിച്ചെടുക്കുന്ന പരമാവധി വേർതിരിച്ചെടുക്കാവുന്ന മൂല്യം പൂളുമായി പങ്കിടുന്നു, കാലക്രമേണ $rkuSOL വിനിമയ നിരക്ക് ഉയർത്തുന്നു.",
          earn3T:"ലേല വരുമാനം",
          earn3B:"Raiku ഉറപ്പുള്ള ബ്ലോക്ക്‌സ്പേസ് Ahead-of-Time (AOT), Just-in-Time (JIT) ലേലങ്ങൾ വഴി ഉറപ്പുള്ള ഉൾപ്പെടുത്തൽ ആവശ്യമുള്ള ട്രേഡിംഗ് സ്ഥാപനങ്ങൾക്ക് വിൽക്കുന്നു. ആ ഏകോപന വരുമാനം $rkuSOL കൈവശമുള്ളവർക്ക് തിരികെ പോകുന്നു — Solana LST-ക്ക് ആദ്യമായി.",
          howTitle:"മൂന്ന് ഘട്ടങ്ങളിൽ സ്റ്റേക്ക് ചെയ്യുക",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com തുറന്ന് Phantom അല്ലെങ്കിൽ Solflare പോലുള്ള Solana വാലറ്റ് ബന്ധിപ്പിക്കുക.",
          step2:"സ്റ്റേക്ക് ചെയ്യാൻ SOL തുക നൽകി സ്ഥിരീകരിക്കുക. പകരം അന്നത്തെ വിനിമയ നിരക്കിൽ $rkuSOL ലഭിക്കും.",
          step3:"നേടാൻ $rkuSOL സൂക്ഷിക്കുക, Solana DeFi-യിൽ ഉപയോഗിക്കുക, അല്ലെങ്കിൽ അതേ പേജിൽ നിന്ന് എപ്പോൾ വേണമെങ്കിലും SOL-ലേക്ക് തിരികെ മാറ്റുക.",
          stakeBtn:"stake.raiku.com-ൽ സ്റ്റേക്ക് ചെയ്യുക",
          sourcesTitle:"ഉറവിടങ്ങൾ",
          srcLlama:"ഇന്നത്തെ TVL-ഉം എല്ലാകാലത്തെയും ഉയർന്നത് ഉൾപ്പെടെയുള്ള പൂർണ്ണ ദൈനംദിന TVL ചരിത്രവും.",
          srcPhantom:"$rkuSOL മിന്റിന്റെ കൈവശമുള്ളവരുടെ എണ്ണവും ചംക്രമണ വിതരണവും.",
          srcSanctum:"അവസാന 10 യുഗങ്ങളിൽ $rkuSOL-നായി നേടിയ APY.",
          srcRaiku:"Raiku-വിന്റെ ഔദ്യോഗിക സ്റ്റേക്കിംഗ് പേജ് — ആകെ സ്റ്റേക്ക് ചെയ്ത SOL-ഉം തത്സമയ വിനിമയ നിരക്കും.",
          srcCompass:"വാലിഡേറ്റർ പ്രൊഫൈൽ: കമ്മീഷൻ, അപ്‌ടൈം, പ്രകടനം.",
          srcBrandName:"ബ്രാൻഡ്",
          srcBrand:"ഈ പേജിന്റെ നിറങ്ങളും ടൈപ്പും Raiku-വിന്റെ ഔദ്യോഗിക ബ്രാൻഡ് കിറ്റിനെ പിന്തുടരുന്നു: Paper, Ink, Geist.",
          footerLeft:"ഒരു സ്വതന്ത്ര കമ്മ്യൂണിറ്റി ഡാഷ്‌ബോർഡ്. Raiku-വുമായി ബന്ധമില്ല.",
          chartAria:"യുഎസ് ഡോളറിൽ $rkuSOL ആകെ ലോക്ക് ചെയ്ത മൂല്യത്തിന്റെ ലൈൻ ചാർട്ട്",
          statScore:"കൈവശമുള്ളവരുടെ ആകെ സ്കോർ",
          statScoreSub:"എല്ലാ കൈവശമുള്ളവരുടെയും ബാലൻസ്-ദിവസങ്ങൾ ഒരുമിച്ച് (1 $rkuSOL = ദിവസത്തിന് 1 പോയിന്റ്), ഓൺ-ചെയിൻ വിതരണ ചരിത്രത്തിൽ നിന്ന്. തത്സമയം വളരുന്നു.",
          liveBadge:"തത്സമയം",
        },
        he: {
          snapBadge:"תמונת מצב · 25 נוב 2026",
          footerSnap:"תמונת מצב · 25 נוב 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ספר סטייקינג",
          langLabel:"שפה",
          kicker:"Raiku · סטייקינג נזיל ב-Solana",
          heroTitle:"כל SOL שהושקע ב-Raiku, מול כולם.",
          heroSub:"$rkuSOL הוא טוקן הסטייקינג הנזיל של Raiku. דף ציבורי זה עוקב אחר כמה SOL מושקע מאחוריו, כמה שווה המאגר, כמה ארנקים מחזיקים בו וכיצד הסך זז מההשקה — הכל ממקורות ציבוריים וניתנים לאימות.",
          statStaked:"סך SOL בסטייקינג",
          heroFigSub:"מושקע דרך מאגר המאמתים של Raiku ומיוצג על ידי $rkuSOL — טוקן שממשיך להרוויח תוך שהוא נשאר נזיל בכל Solana DeFi.",
          statTvl:"ערך נעול כולל",
          statTvlSub:"ערך מאגר הסטייקינג בדולרים אמריקאיים (DefiLlama).",
          statHolders:"סך מחזיקים",
          statHoldersSub:"ארנקים שמחזיקים $rkuSOL (Phantom).",
          statSupply:"אספקת $rkuSOL",
          statSupplySub:"טוקנים במחזור (Phantom).",
          statApy:"APY סטייקינג",
          statApySub:"תשואה שהתממשה ב-10 התקופות האחרונות (Sanctum).",
          statRate:"שער המרה",
          statRateSub:"SOL ל-1 $rkuSOL, נגזר מסטייק ÷ אספקה.",
          statPrice:"מחיר $rkuSOL",
          statPriceSub:"נגזר מ-TVL ÷ אספקה (DefiLlama, Phantom).",
          chartTitle:"התקדמות הסטייקינג",
          chartTag:"TVL · USD · יומי",
          chartIntro:"הערך הנעול הכולל של המאגר, יום אחר יום, מאז DefiLlama החלה לעקוב אחר Raiku Staked SOL ב-19 בספטמבר 2026.",
          range30:"30 הימים האחרונים",
          rangeAll:"כל הזמן",
          chg30Label:"שינוי 30 יום",
          chg7Label:"שינוי 7 ימים",
          athNow:"עכשיו",
          athOf:"מהשיא ההיסטורי",
          athHigh:"שיא היסטורי",
          pointsTitle:"נקודות מחזיקים",
          pointsTag:"פארמינג · מצב",
          pointsStatusTitle:"עדיין אין תוכנית נקודות רשמית",
          pointsStatusBody:"נכון לתמונת מצב זו, Raiku אינה מפעילה תוכנית נקודות ציבורית למחזיקי $rkuSOL, ושום סך נקודות אינו מתפרסם רשמית בשום מקום. מה שמחזיקים מרוויחים היום הוא תשואה: ה-APY שלמעלה, שמשולם דרך שער ההמרה העולה של $rkuSOL. אם Raiku תכריז על תוכנית נקודות, היא תופיע תחילה בערוצים הרשמיים של Raiku — התייחסו בזהירות לכל טענת נקודות לא רשמית.",
          trackerTitle:"יומן הנקודות שלכם",
          trackerNote:"עושים פארמינג לפלטפורמות שמתגמלות פעילות $rkuSOL? שמרו ספירה שוטפת כאן. רשומות חיות רק כל עוד הדף פתוח — דבר אינו נשמר או נשלח לשום מקום.",
          platformLabel:"פלטפורמה",
          pointsLabel:"נקודות",
          noteLabel:"הערה (אופציונלי)",
          addBtn:"הוספת רשומה",
          optOther:"אחר",
          emptyLog:"אין עדיין רשומות.",
          totalPoints:"סך נקודות שנרשמו",
          deleteLabel:"מחיקה",
          aboutTitle:"מאיפה התשואה מגיעה",
          aboutTag:"$rkuSOL · הכנסות",
          aboutIntro:"טוקן סטייקינג נזיל רגיל מרוויח מתגמולי אינפלציה ולכל היותר MEV. $rkuSOL מוסיף מקור שלישי: הכנסות ממכרזי תיאום מרחב הבלוק של Raiku.",
          earn1T:"תגמולי סטייקינג",
          earn1B:"SOL שהושקע אצל המאמת של Raiku מרוויח את תגמולי האינפלציה של רשת Solana. המאמת גובה עמלה של 0% ועמלת MEV של 0%, כך שהתגמולים עוברים במלואם לסטייקרים.",
          earn2T:"MEV",
          earn2B:"הערך המרבי הניתן לחילוץ שהמאמת לוכד בעת יצירת בלוקים מתחלק עם המאגר, ומעלה את שער ההמרה של $rkuSOL לאורך זמן.",
          earn3T:"הכנסות ממכרזים",
          earn3B:"Raiku מוכרת מרחב בלוק מובטח במכרזי Ahead-of-Time (AOT) ו-Just-in-Time (JIT) לחברות מסחר שזקוקות להכללה ודאית. הכנסות התיאום הללו חוזרות למחזיקי $rkuSOL — ראשונה ל-LST ב-Solana.",
          howTitle:"סטייקינג בשלושה צעדים",
          howTag:"stake.raiku.com",
          step1:"פתחו את stake.raiku.com וחברו ארנק Solana כמו Phantom או Solflare.",
          step2:"הזינו סכום SOL ואשרו. בתמורה תקבלו $rkuSOL בשער ההמרה של היום.",
          step3:"החזיקו $rkuSOL כדי להרוויח, השתמשו בו בכל Solana DeFi, או המירו חזרה ל-SOL בכל עת מאותו דף.",
          stakeBtn:"סטייקינג ב-stake.raiku.com",
          sourcesTitle:"מקורות",
          srcLlama:"TVL של היום וההיסטוריה היומית המלאה של TVL, כולל השיא ההיסטורי.",
          srcPhantom:"מספר המחזיקים והאספקה במחזור של מינט $rkuSOL.",
          srcSanctum:"APY שהתממש עבור $rkuSOL ב-10 התקופות האחרונות.",
          srcRaiku:"דף הסטייקינג הרשמי של Raiku — סך SOL בסטייקינג ושער ההמרה החי.",
          srcCompass:"פרופיל המאמת: עמלה, זמן פעולה וביצועים.",
          srcBrandName:"מותג",
          srcBrand:"הצבעים והטיפוגרפיה של דף זה עוקבים אחר ערכת המותג הרשמית של Raiku: Paper, Ink ו-Geist.",
          footerLeft:"דשבורד קהילתי עצמאי. אינו קשור ל-Raiku.",
          chartAria:"גרף קו של הערך הנעול הכולל של $rkuSOL בדולרים אמריקאיים",
          statScore:"סך ניקוד המחזיקים",
          statScoreSub:"ימי-יתרה של כל המחזיקים יחד (1 $rkuSOL = נקודה אחת ביום), מהיסטוריית האספקה בשרשרת. גדל חי.",
          liveBadge:"חי",
        },
        el: {
          snapBadge:"Στιγμιότυπο · 25 Νοε 2026",
          footerSnap:"ΣΤΙΓΜΙΟΤΥΠΟ · 25 ΝΟΕ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ΚΑΘΟΛΙΚΟ STAKING",
          langLabel:"Γλώσσα",
          kicker:"Raiku · Ρευστό staking στο Solana",
          heroTitle:"Κάθε SOL που έχει γίνει staking με τη Raiku, μπροστά σε όλους.",
          heroSub:"Το $rkuSOL είναι το token ρευστού staking της Raiku. Αυτή η δημόσια σελίδα παρακολουθεί πόσο SOL έχει γίνει staking πίσω του, πόσο αξίζει το pool, πόσα πορτοφόλια το κρατούν και πώς κινήθηκε το σύνολο από την έναρξη — όλα από δημόσιες, επαληθεύσιμες πηγές.",
          statStaked:"Σύνολο SOL σε staking",
          heroFigSub:"Έχει γίνει staking μέσω του pool επικυρωτών της Raiku και αντιπροσωπεύεται από το $rkuSOL — ένα token που συνεχίζει να κερδίζει ενώ παραμένει ρευστό σε όλο το Solana DeFi.",
          statTvl:"Συνολική κλειδωμένη αξία",
          statTvlSub:"Η αξία του pool staking σε δολάρια ΗΠΑ (DefiLlama).",
          statHolders:"Σύνολο κατόχων",
          statHoldersSub:"Πορτοφόλια που κρατούν $rkuSOL (Phantom).",
          statSupply:"Προσφορά $rkuSOL",
          statSupplySub:"Token σε κυκλοφορία (Phantom).",
          statApy:"APY staking",
          statApySub:"Πραγματοποιημένη απόδοση τις τελευταίες 10 εποχές (Sanctum).",
          statRate:"Ισοτιμία",
          statRateSub:"SOL ανά 1 $rkuSOL, προκύπτει από stake ÷ προσφορά.",
          statPrice:"Τιμή $rkuSOL",
          statPriceSub:"Προκύπτει από TVL ÷ προσφορά (DefiLlama, Phantom).",
          chartTitle:"Πρόοδος staking",
          chartTag:"TVL · USD · Ημερησίως",
          chartIntro:"Η συνολική κλειδωμένη αξία του pool, μέρα με τη μέρα, από τότε που η DefiLlama άρχισε να παρακολουθεί το Raiku Staked SOL στις 19 Σεπτεμβρίου 2026.",
          range30:"Τελευταίες 30 ημέρες",
          rangeAll:"Όλο το διάστημα",
          chg30Label:"Μεταβολή 30 ημερών",
          chg7Label:"Μεταβολή 7 ημερών",
          athNow:"Τώρα",
          athOf:"του ιστορικού υψηλού",
          athHigh:"Ιστορικό υψηλό",
          pointsTitle:"Πόντοι κατόχων",
          pointsTag:"Farming · Κατάσταση",
          pointsStatusTitle:"Δεν υπάρχει ακόμη επίσημο πρόγραμμα πόντων",
          pointsStatusBody:"Μέχρι αυτό το στιγμιότυπο, η Raiku δεν λειτουργεί κανένα δημόσιο πρόγραμμα πόντων για κατόχους $rkuSOL και κανένα σύνολο πόντων δεν δημοσιεύεται επίσημα πουθενά. Αυτό που κερδίζουν οι κάτοχοι σήμερα είναι η απόδοση: το παραπάνω APY, που πληρώνεται μέσω της αυξανόμενης ισοτιμίας του $rkuSOL. Αν η Raiku ανακοινώσει πρόγραμμα πόντων, θα εμφανιστεί πρώτα στα επίσημα κανάλια της Raiku — αντιμετωπίστε κάθε ανεπίσημο ισχυρισμό πόντων με προσοχή.",
          trackerTitle:"Το δικό σας ημερολόγιο πόντων",
          trackerNote:"Κάνετε farming πόντων σε πλατφόρμες που επιβραβεύουν δραστηριότητα $rkuSOL; Κρατήστε εδώ έναν τρέχοντα λογαριασμό. Οι καταχωρήσεις ζουν μόνο όσο αυτή η σελίδα είναι ανοιχτή — τίποτα δεν αποθηκεύεται ή στέλνεται πουθενά.",
          platformLabel:"Πλατφόρμα",
          pointsLabel:"Πόντοι",
          noteLabel:"Σημείωση (προαιρετικό)",
          addBtn:"Προσθήκη καταχώρησης",
          optOther:"Άλλο",
          emptyLog:"Καμία καταχώρηση ακόμη.",
          totalPoints:"Σύνολο καταγεγραμμένων πόντων",
          deleteLabel:"Διαγραφή",
          aboutTitle:"Από πού προέρχεται η απόδοση",
          aboutTag:"$rkuSOL · Κέρδη",
          aboutIntro:"Ένα συμβατικό token ρευστού staking κερδίζει από ανταμοιβές πληθωρισμού και στην καλύτερη περίπτωση MEV. Το $rkuSOL προσθέτει μια τρίτη πηγή: έσοδα από τις δημοπρασίες συντονισμού blockspace της Raiku.",
          earn1T:"Ανταμοιβές staking",
          earn1B:"Το SOL που έχει γίνει staking με τον επικυρωτή της Raiku κερδίζει τις ανταμοιβές πληθωρισμού του δικτύου Solana. Ο επικυρωτής παίρνει προμήθεια 0% και προμήθεια MEV 0%, οπότε οι ανταμοιβές πηγαίνουν εξ ολοκλήρου στους stakers.",
          earn2T:"MEV",
          earn2B:"Η μέγιστη εξαγώγιμη αξία που συλλαμβάνει ο επικυρωτής κατά την παραγωγή μπλοκ μοιράζεται με το pool, ανεβάζοντας την ισοτιμία του $rkuSOL με τον χρόνο.",
          earn3T:"Έσοδα δημοπρασιών",
          earn3B:"Η Raiku πουλά εγγυημένο blockspace μέσω δημοπρασιών Ahead-of-Time (AOT) και Just-in-Time (JIT) σε εμπορικές εταιρείες που χρειάζονται βέβαιη συμπερίληψη. Αυτά τα έσοδα συντονισμού επιστρέφουν στους κατόχους $rkuSOL — πρώτη φορά για LST στο Solana.",
          howTitle:"Staking σε τρία βήματα",
          howTag:"stake.raiku.com",
          step1:"Ανοίξτε το stake.raiku.com και συνδέστε ένα πορτοφόλι Solana όπως Phantom ή Solflare.",
          step2:"Εισαγάγετε ένα ποσό SOL και επιβεβαιώστε. Σε αντάλλαγμα λαμβάνετε $rkuSOL με την ισοτιμία της ημέρας.",
          step3:"Κρατήστε το $rkuSOL για να κερδίζετε, χρησιμοποιήστε το σε όλο το Solana DeFi ή μετατρέψτε το ξανά σε SOL ανά πάσα στιγμή από την ίδια σελίδα.",
          stakeBtn:"Staking στο stake.raiku.com",
          sourcesTitle:"Πηγές",
          srcLlama:"Το σημερινό TVL και το πλήρες ημερήσιο ιστορικό TVL, συμπεριλαμβανομένου του ιστορικού υψηλού.",
          srcPhantom:"Αριθμός κατόχων και κυκλοφορούσα προσφορά του mint $rkuSOL.",
          srcSanctum:"Πραγματοποιημένο APY για το $rkuSOL τις τελευταίες 10 εποχές.",
          srcRaiku:"Η επίσημη σελίδα staking της Raiku — σύνολο SOL σε staking και ζωντανή ισοτιμία.",
          srcCompass:"Προφίλ επικυρωτή: προμήθεια, χρόνος λειτουργίας και απόδοση.",
          srcBrandName:"Μάρκα",
          srcBrand:"Τα χρώματα και η τυπογραφία αυτής της σελίδας ακολουθούν το επίσημο brand kit της Raiku: Paper, Ink και Geist.",
          footerLeft:"Ένας ανεξάρτητος πίνακας κοινότητας. Δεν συνδέεται με τη Raiku.",
          chartAria:"Γράφημα γραμμής της συνολικής κλειδωμένης αξίας του $rkuSOL σε δολάρια ΗΠΑ",
          statScore:"Συνολικό σκορ κατόχων",
          statScoreSub:"Ημέρες-υπολοίπου όλων των κατόχων μαζί (1 $rkuSOL = 1 πόντος την ημέρα), από το ιστορικό προσφοράς on-chain. Αυξάνεται ζωντανά.",
          liveBadge:"Ζωντανά",
        },
        sv: {
          snapBadge:"Ögonblicksbild · 25 nov 2026",
          footerSnap:"ÖGONBLICKSBILD · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKINGREGISTER",
          langLabel:"Språk",
          kicker:"Raiku · Likvid staking på Solana",
          heroTitle:"Varje SOL som stakats med Raiku, öppet för alla.",
          heroSub:"$rkuSOL är Raikus likvida staking-token. Denna offentliga sida följer hur mycket SOL som är stakat bakom den, vad poolen är värd, hur många plånböcker som håller den och hur totalen rört sig sedan lanseringen — allt från offentliga, verifierbara källor.",
          statStaked:"Totalt stakat SOL",
          heroFigSub:"Stakat via Raikus validatorpool och representerat av $rkuSOL — en token som fortsätter att tjäna medan den förblir likvid i hela Solana DeFi.",
          statTvl:"Totalt låst värde",
          statTvlSub:"Stakingpoolens värde i amerikanska dollar (DefiLlama).",
          statHolders:"Totalt antal innehavare",
          statHoldersSub:"Plånböcker som håller $rkuSOL (Phantom).",
          statSupply:"$rkuSOL-utbud",
          statSupplySub:"Tokens i omlopp (Phantom).",
          statApy:"Staking-APY",
          statApySub:"Realiserad avkastning under de senaste 10 epokerna (Sanctum).",
          statRate:"Växelkurs",
          statRateSub:"SOL per 1 $rkuSOL, härlett ur stake ÷ utbud.",
          statPrice:"$rkuSOL-pris",
          statPriceSub:"Härlett ur TVL ÷ utbud (DefiLlama, Phantom).",
          chartTitle:"Stakingframsteg",
          chartTag:"TVL · USD · Dagligen",
          chartIntro:"Poolens totala låsta värde, dag för dag, sedan DefiLlama började följa Raiku Staked SOL den 19 september 2026.",
          range30:"Senaste 30 dagarna",
          rangeAll:"All tid",
          chg30Label:"30-dagars förändring",
          chg7Label:"7-dagars förändring",
          athNow:"Nu",
          athOf:"av högsta någonsin",
          athHigh:"Högsta någonsin",
          pointsTitle:"Innehavarpoäng",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Inget officiellt poängprogram ännu",
          pointsStatusBody:"Fram till denna ögonblicksbild driver Raiku inget offentligt poängprogram för $rkuSOL-innehavare, och ingen poängtotal publiceras officiellt någonstans. Det innehavare tjänar i dag är avkastning: APY:t ovan, som betalas via $rkuSOL:s stigande växelkurs. Om Raiku tillkännager ett poängprogram dyker det upp först i Raikus officiella kanaler — behandla alla inofficiella poängpåståenden med försiktighet.",
          trackerTitle:"Din egen poänglogg",
          trackerNote:"Farmar du poäng på plattformar som belönar $rkuSOL-aktivitet? För en löpande räkning här. Poster lever bara medan denna sida är öppen — ingenting sparas eller skickas någonstans.",
          platformLabel:"Plattform",
          pointsLabel:"Poäng",
          noteLabel:"Anteckning (valfritt)",
          addBtn:"Lägg till post",
          optOther:"Annat",
          emptyLog:"Inga poster ännu.",
          totalPoints:"Totalt loggade poäng",
          deleteLabel:"Ta bort",
          aboutTitle:"Var avkastningen kommer ifrån",
          aboutTag:"$rkuSOL · Intäkter",
          aboutIntro:"En vanlig likvid staking-token tjänar på inflationsbelöningar och i bästa fall MEV. $rkuSOL lägger till en tredje källa: intäkter från Raikus auktioner för blockspace-samordning.",
          earn1T:"Stakingbelöningar",
          earn1B:"SOL som stakats hos Raikus validator tjänar Solana-nätverkets inflationsbelöningar. Validatorn tar 0 % provision och 0 % MEV-provision, så belöningarna går helt till stakers.",
          earn2T:"MEV",
          earn2B:"Det maximalt extraherbara värde som validatorn fångar vid blockproduktion delas med poolen, vilket höjer $rkuSOL:s växelkurs över tid.",
          earn3T:"Auktionsintäkter",
          earn3B:"Raiku säljer garanterad blockspace via Ahead-of-Time (AOT)- och Just-in-Time (JIT)-auktioner till handelsföretag som behöver säker inkludering. De samordningsintäkterna går tillbaka till $rkuSOL-innehavare — först för en Solana-LST.",
          howTitle:"Staka i tre steg",
          howTag:"stake.raiku.com",
          step1:"Öppna stake.raiku.com och anslut en Solana-plånbok som Phantom eller Solflare.",
          step2:"Ange ett belopp i SOL och bekräfta. I gengäld får du $rkuSOL till dagens växelkurs.",
          step3:"Håll $rkuSOL för att tjäna, använd den i hela Solana DeFi, eller unstaka tillbaka till SOL när som helst från samma sida.",
          stakeBtn:"Staka på stake.raiku.com",
          sourcesTitle:"Källor",
          srcLlama:"Dagens TVL och hela den dagliga TVL-historiken, inklusive högsta någonsin.",
          srcPhantom:"Antal innehavare och cirkulerande utbud för $rkuSOL-minten.",
          srcSanctum:"Realiserad APY för $rkuSOL under de senaste 10 epokerna.",
          srcRaiku:"Raikus officiella staking-sida — totalt stakat SOL och den live växelkursen.",
          srcCompass:"Validatorprofil: provision, drifttid och prestanda.",
          srcBrandName:"Varumärke",
          srcBrand:"Denna sidas färger och typografi följer Raikus officiella varumärkespaket: Paper, Ink och Geist.",
          footerLeft:"En oberoende communitydashboard. Inte ansluten till Raiku.",
          chartAria:"Linjediagram över $rkuSOL:s totala låsta värde i amerikanska dollar",
          statScore:"Innehavarnas totalpoäng",
          statScoreSub:"Saldodagar för alla innehavare tillsammans (1 $rkuSOL = 1 poäng per dag), från on-chain utbudshistorik. Växer live.",
          liveBadge:"Live",
        },
        nb: {
          snapBadge:"Øyeblikksbilde · 25. nov 2026",
          footerSnap:"ØYEBLIKSBILDE · 25. NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKINGREGISTER",
          langLabel:"Språk",
          kicker:"Raiku · Likvid staking på Solana",
          heroTitle:"Hver SOL staket med Raiku, åpen for alle.",
          heroSub:"$rkuSOL er Raikus likvide staking-token. Denne offentlige siden følger hvor mye SOL som er staket bak den, hva poolen er verdt, hvor mange lommebøker som holder den, og hvordan totalen har beveget seg siden lanseringen — alt fra offentlige, verifiserbare kilder.",
          statStaked:"Totalt staket SOL",
          heroFigSub:"Staket via Raikus validatorpool og representert av $rkuSOL — en token som fortsetter å tjene mens den forblir likvid i hele Solana DeFi.",
          statTvl:"Total låst verdi",
          statTvlSub:"Stakingpoolens verdi i amerikanske dollar (DefiLlama).",
          statHolders:"Totalt antall innehavere",
          statHoldersSub:"Lommebøker som holder $rkuSOL (Phantom).",
          statSupply:"$rkuSOL-tilbud",
          statSupplySub:"Tokens i sirkulasjon (Phantom).",
          statApy:"Staking-APY",
          statApySub:"Realisert avkastning de siste 10 epokene (Sanctum).",
          statRate:"Vekslingskurs",
          statRateSub:"SOL per 1 $rkuSOL, avledet fra stake ÷ tilbud.",
          statPrice:"$rkuSOL-pris",
          statPriceSub:"Avledet fra TVL ÷ tilbud (DefiLlama, Phantom).",
          chartTitle:"Stakingfremgang",
          chartTag:"TVL · USD · Daglig",
          chartIntro:"Poolens totale låste verdi, dag for dag, siden DefiLlama begynte å følge Raiku Staked SOL 19. september 2026.",
          range30:"Siste 30 dager",
          rangeAll:"All tid",
          chg30Label:"30-dagers endring",
          chg7Label:"7-dagers endring",
          athNow:"Nå",
          athOf:"av høyeste noensinne",
          athHigh:"Høyeste noensinne",
          pointsTitle:"Innehaverpoeng",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Ingen offisiell poengordning ennå",
          pointsStatusBody:"Per dette øyeblikksbildet driver Raiku ingen offentlig poengordning for $rkuSOL-innehavere, og ingen poengsum publiseres offisielt noe sted. Det innehavere tjener i dag er avkastning: APY-en ovenfor, som betales via $rkuSOLs stigende vekslingskurs. Hvis Raiku kunngjør en poengordning, dukker den opp først i Raikus offisielle kanaler — behandle alle uoffisielle poengpåstander med forsiktighet.",
          trackerTitle:"Din egen poenglogg",
          trackerNote:"Farmer du poeng på plattformer som belønner $rkuSOL-aktivitet? Før en løpende telling her. Poster lever bare mens denne siden er åpen — ingenting lagres eller sendes noe sted.",
          platformLabel:"Plattform",
          pointsLabel:"Poeng",
          noteLabel:"Notat (valgfritt)",
          addBtn:"Legg til post",
          optOther:"Annet",
          emptyLog:"Ingen poster ennå.",
          totalPoints:"Totalt loggede poeng",
          deleteLabel:"Slett",
          aboutTitle:"Hvor avkastningen kommer fra",
          aboutTag:"$rkuSOL · Inntjening",
          aboutIntro:"En vanlig likvid staking-token tjener på inflasjonsbelønninger og i beste fall MEV. $rkuSOL legger til en tredje kilde: inntekter fra Raikus auksjoner for blockspace-koordinering.",
          earn1T:"Stakingbelønninger",
          earn1B:"SOL staket hos Raikus validator tjener Solana-nettverkets inflasjonsbelønninger. Validatoren tar 0 % provisjon og 0 % MEV-provisjon, så belønningene går helt til stakere.",
          earn2T:"MEV",
          earn2B:"Den maksimalt ekstraherbare verdien validatoren fanger under blokkproduksjon deles med poolen, noe som hever $rkuSOLs vekslingskurs over tid.",
          earn3T:"Auksjonsinntekter",
          earn3B:"Raiku selger garantert blockspace via Ahead-of-Time (AOT)- og Just-in-Time (JIT)-auksjoner til handelsfirmaer som trenger sikker inkludering. De koordineringsinntektene går tilbake til $rkuSOL-innehavere — først for en Solana-LST.",
          howTitle:"Stake i tre steg",
          howTag:"stake.raiku.com",
          step1:"Åpne stake.raiku.com og koble til en Solana-lommebok som Phantom eller Solflare.",
          step2:"Skriv inn et beløp i SOL og bekreft. I retur får du $rkuSOL til dagens vekslingskurs.",
          step3:"Hold $rkuSOL for å tjene, bruk den i hele Solana DeFi, eller unstake tilbake til SOL når som helst fra samme side.",
          stakeBtn:"Stake på stake.raiku.com",
          sourcesTitle:"Kilder",
          srcLlama:"Dagens TVL og hele den daglige TVL-historikken, inkludert høyeste noensinne.",
          srcPhantom:"Antall innehavere og sirkulerende tilbud for $rkuSOL-minten.",
          srcSanctum:"Realisert APY for $rkuSOL de siste 10 epokene.",
          srcRaiku:"Raikus offisielle staking-side — totalt staket SOL og den live vekslingskursen.",
          srcCompass:"Validatorprofil: provisjon, oppetid og ytelse.",
          srcBrandName:"Merkevare",
          srcBrand:"Denne sidens farger og typografi følger Raikus offisielle merkevarepakke: Paper, Ink og Geist.",
          footerLeft:"Et uavhengig fellesskapsdashbord. Ikke tilknyttet Raiku.",
          chartAria:"Linjediagram over $rkuSOLs totale låste verdi i amerikanske dollar",
          statScore:"Innehavernes totalscore",
          statScoreSub:"Saldodager for alle innehavere samlet (1 $rkuSOL = 1 poeng per dag), fra on-chain tilbudshistorikk. Vokser live.",
          liveBadge:"Live",
        },
        da: {
          snapBadge:"Øjebliksbillede · 25. nov 2026",
          footerSnap:"ØJEBLIKSBILLEDE · 25. NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKINGREGISTER",
          langLabel:"Sprog",
          kicker:"Raiku · Likvid staking på Solana",
          heroTitle:"Hver SOL staket med Raiku, åben for alle.",
          heroSub:"$rkuSOL er Raikus likvide staking-token. Denne offentlige side følger, hvor meget SOL der er staket bag den, hvad poolen er værd, hvor mange tegnebøger der holder den, og hvordan totalen har bevæget sig siden lanceringen — alt fra offentlige, verificerbare kilder.",
          statStaked:"Total staket SOL",
          heroFigSub:"Staket via Raikus validatorpool og repræsenteret af $rkuSOL — en token, der fortsætter med at tjene, mens den forbliver likvid i hele Solana DeFi.",
          statTvl:"Total låst værdi",
          statTvlSub:"Stakingpoolens værdi i amerikanske dollar (DefiLlama).",
          statHolders:"Samlet antal indehavere",
          statHoldersSub:"Tegnebøger, der holder $rkuSOL (Phantom).",
          statSupply:"$rkuSOL-udbud",
          statSupplySub:"Tokens i omløb (Phantom).",
          statApy:"Staking-APY",
          statApySub:"Realiseret afkast de seneste 10 epoker (Sanctum).",
          statRate:"Vekselkurs",
          statRateSub:"SOL pr. 1 $rkuSOL, udledt af stake ÷ udbud.",
          statPrice:"$rkuSOL-pris",
          statPriceSub:"Udledt af TVL ÷ udbud (DefiLlama, Phantom).",
          chartTitle:"Stakingfremskridt",
          chartTag:"TVL · USD · Dagligt",
          chartIntro:"Poolens totale låste værdi, dag for dag, siden DefiLlama begyndte at følge Raiku Staked SOL den 19. september 2026.",
          range30:"Seneste 30 dage",
          rangeAll:"Al tid",
          chg30Label:"30-dages ændring",
          chg7Label:"7-dages ændring",
          athNow:"Nu",
          athOf:"af højeste nogensinde",
          athHigh:"Højeste nogensinde",
          pointsTitle:"Indehaverpoint",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Endnu intet officielt pointprogram",
          pointsStatusBody:"Pr. dette øjebliksbillede driver Raiku intet offentligt pointprogram for $rkuSOL-indehavere, og ingen pointtotal offentliggøres officielt nogen steder. Det, indehavere tjener i dag, er afkast: APY'en ovenfor, som betales via $rkuSOLs stigende vekselkurs. Hvis Raiku annoncerer et pointprogram, dukker det op først i Raikus officielle kanaler — behandl alle uofficielle pointpåstande med forsigtighed.",
          trackerTitle:"Din egen pointlog",
          trackerNote:"Farmer du point på platforme, der belønner $rkuSOL-aktivitet? Før en løbende optælling her. Poster lever kun, mens denne side er åben — intet gemmes eller sendes nogen steder.",
          platformLabel:"Platform",
          pointsLabel:"Point",
          noteLabel:"Note (valgfrit)",
          addBtn:"Tilføj post",
          optOther:"Andet",
          emptyLog:"Ingen poster endnu.",
          totalPoints:"Samlet loggede point",
          deleteLabel:"Slet",
          aboutTitle:"Hvor afkastet kommer fra",
          aboutTag:"$rkuSOL · Indtjening",
          aboutIntro:"En almindelig likvid staking-token tjener på inflationsbelønninger og i bedste fald MEV. $rkuSOL tilføjer en tredje kilde: indtægter fra Raikus auktioner for blockspace-koordinering.",
          earn1T:"Stakingbelønninger",
          earn1B:"SOL staket hos Raikus validator tjener Solana-netværkets inflationsbelønninger. Validatoren tager 0 % provision og 0 % MEV-provision, så belønningerne går helt til stakere.",
          earn2T:"MEV",
          earn2B:"Den maksimalt ekstraherbare værdi, validatoren fanger under blokproduktion, deles med poolen, hvilket hæver $rkuSOLs vekselkurs over tid.",
          earn3T:"Auktionsindtægter",
          earn3B:"Raiku sælger garanteret blockspace via Ahead-of-Time (AOT)- og Just-in-Time (JIT)-auktioner til handelsfirmaer, der har brug for sikker inklusion. De koordineringsindtægter går tilbage til $rkuSOL-indehavere — først for en Solana-LST.",
          howTitle:"Stake i tre trin",
          howTag:"stake.raiku.com",
          step1:"Åbn stake.raiku.com og forbind en Solana-tegnebog som Phantom eller Solflare.",
          step2:"Indtast et beløb i SOL og bekræft. Til gengæld får du $rkuSOL til dagens vekselkurs.",
          step3:"Hold $rkuSOL for at tjene, brug den i hele Solana DeFi, eller unstake tilbage til SOL når som helst fra samme side.",
          stakeBtn:"Stake på stake.raiku.com",
          sourcesTitle:"Kilder",
          srcLlama:"Dagens TVL og hele den daglige TVL-historik, inklusive højeste nogensinde.",
          srcPhantom:"Antal indehavere og cirkulerende udbud for $rkuSOL-minten.",
          srcSanctum:"Realiseret APY for $rkuSOL de seneste 10 epoker.",
          srcRaiku:"Raikus officielle staking-side — total staket SOL og den live vekselkurs.",
          srcCompass:"Validatorprofil: provision, oppetid og ydeevne.",
          srcBrandName:"Mærke",
          srcBrand:"Denne sides farver og typografi følger Raikus officielle mærkepakke: Paper, Ink og Geist.",
          footerLeft:"Et uafhængigt fællesskabsdashboard. Ikke tilknyttet Raiku.",
          chartAria:"Linjediagram over $rkuSOLs totale låste værdi i amerikanske dollar",
          statScore:"Indehavernes totalscore",
          statScoreSub:"Saldodage for alle indehavere samlet (1 $rkuSOL = 1 point om dagen), fra on-chain udbudshistorik. Vokser live.",
          liveBadge:"Live",
        },
        fi: {
          snapBadge:"Tilannekuva · 25.11.2026",
          footerSnap:"TILANNEKUVA · 25.11.2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STEIKKAUSKIRJANPITO",
          langLabel:"Kieli",
          kicker:"Raiku · Likvidi steikkaus Solanalla",
          heroTitle:"Jokainen Raikulla steikattu SOL, kaikkien nähtävillä.",
          heroSub:"$rkuSOL on Raikun likvidi steikkaustoken. Tämä julkinen sivu seuraa, kuinka paljon SOL on steikattu sen taakse, paljonko pooli on arvoltaan, kuinka monta lompakkoa sitä pitää ja miten kokonaismäärä on liikkunut lanseerauksesta — kaikki julkisista, todennettavista lähteistä.",
          statStaked:"Steikattu SOL yhteensä",
          heroFigSub:"Steikattu Raikun validaattoripoolin kautta ja edustettuna $rkuSOLilla — tokenilla, joka ansaitsee edelleen pysyen likvidinä koko Solana DeFissä.",
          statTvl:"Lukittu kokonaisarvo",
          statTvlSub:"Steikkauspoolin arvo Yhdysvaltain dollareissa (DefiLlama).",
          statHolders:"Haltijoita yhteensä",
          statHoldersSub:"$rkuSOLia pitävät lompakot (Phantom).",
          statSupply:"$rkuSOL-tarjouma",
          statSupplySub:"Kierrossa olevat tokenit (Phantom).",
          statApy:"Steikkaus-APY",
          statApySub:"Toteutunut tuotto viimeisen 10 epookin ajalta (Sanctum).",
          statRate:"Vaihtokurssi",
          statRateSub:"SOL per 1 $rkuSOL, johdettu steikistä ÷ tarjouma.",
          statPrice:"$rkuSOL-hinta",
          statPriceSub:"Johdettu TVL:stä ÷ tarjouma (DefiLlama, Phantom).",
          chartTitle:"Steikkauksen edistyminen",
          chartTag:"TVL · USD · Päivittäin",
          chartIntro:"Poolin lukittu kokonaisarvo, päivä päivältä, siitä lähtien kun DefiLlama alkoi seurata Raiku Staked SOLia 19. syyskuuta 2026.",
          range30:"Viimeiset 30 päivää",
          rangeAll:"Kaikki aika",
          chg30Label:"30 päivän muutos",
          chg7Label:"7 päivän muutos",
          athNow:"Nyt",
          athOf:"kaikkien aikojen huipusta",
          athHigh:"Kaikkien aikojen huippu",
          pointsTitle:"Haltijapisteet",
          pointsTag:"Farminen · Tila",
          pointsStatusTitle:"Ei vielä virallista pisteohjelmaa",
          pointsStatusBody:"Tähän tilannekuvaan mennessä Raiku ei pyöritä julkista pisteohjelmaa $rkuSOL-haltijoille, eikä pistekokonaismäärää julkaista virallisesti missään. Se, mitä haltijat tänään ansaitsevat, on tuotto: yllä oleva APY, joka maksetaan $rkuSOLin nousevan vaihtokurssin kautta. Jos Raiku ilmoittaa pisteohjelmasta, se ilmestyy ensin Raikun virallisissa kanavissa — suhtaudu kaikkiin epävirallisiin pistevaatimuksiin varoen.",
          trackerTitle:"Oma pistelokisi",
          trackerNote:"Farmitko pisteitä alustoilla, jotka palkitsevat $rkuSOL-toimintaa? Pidä juoksevaa kirjanpitoa täällä. Merkinnät elävät vain tämän sivun ollessa auki — mitään ei tallenneta tai lähetetä minnekään.",
          platformLabel:"Alusta",
          pointsLabel:"Pisteet",
          noteLabel:"Muistiinpano (valinnainen)",
          addBtn:"Lisää merkintä",
          optOther:"Muu",
          emptyLog:"Ei vielä merkintöjä.",
          totalPoints:"Kirjatut pisteet yhteensä",
          deleteLabel:"Poista",
          aboutTitle:"Mistä tuotto tulee",
          aboutTag:"$rkuSOL · Ansiot",
          aboutIntro:"Tavallinen likvidi steikkaustoken ansaitsee inflaatiopalkkioista ja parhaimmillaan MEV:stä. $rkuSOL lisää kolmannen lähteen: Raikun lohkotilan koordinointihuutokauppojen tuotot.",
          earn1T:"Steikkauspalkkiot",
          earn1B:"Raikun validaattorilla steikattu SOL ansaitsee Solana-verkon inflaatiopalkkiot. Validaattori ottaa 0 % komission ja 0 % MEV-komission, joten palkkiot menevät kokonaan steikkaajille.",
          earn2T:"MEV",
          earn2B:"Suurin irrotettavissa oleva arvo, jonka validaattori nappaa lohkoja tuottaessaan, jaetaan poolin kanssa, mikä nostaa $rkuSOLin vaihtokurssia ajan myötä.",
          earn3T:"Huutokauppatuotot",
          earn3B:"Raiku myy taattua lohkotilaa Ahead-of-Time (AOT)- ja Just-in-Time (JIT)-huutokaupoissa kaupankäyntiyrityksille, jotka tarvitsevat varman sisällytyksen. Nuo koordinointituotot palaavat $rkuSOL-haltijoille — ensimmäisenä Solana-LST:lle.",
          howTitle:"Steikkaa kolmessa vaiheessa",
          howTag:"stake.raiku.com",
          step1:"Avaa stake.raiku.com ja yhdistä Solana-lompakko, kuten Phantom tai Solflare.",
          step2:"Syötä SOL-määrä ja vahvista. Vastineeksi saat $rkuSOLia päivän vaihtokurssilla.",
          step3:"Pidä $rkuSOLia ansaitaksesi, käytä sitä koko Solana DeFissä tai unsteikkaa takaisin SOLiksi milloin tahansa samalta sivulta.",
          stakeBtn:"Steikkaa stake.raiku.comissa",
          sourcesTitle:"Lähteet",
          srcLlama:"Tämän päivän TVL ja koko päivittäinen TVL-historia, mukaan lukien kaikkien aikojen huippu.",
          srcPhantom:"$rkuSOL-mintin haltijamäärä ja kierrossa oleva tarjouma.",
          srcSanctum:"$rkuSOLin toteutunut APY viimeisen 10 epookin ajalta.",
          srcRaiku:"Raikun virallinen steikkaussivu — steikattu SOL yhteensä ja live-vaihtokurssi.",
          srcCompass:"Validaattoriprofiili: komissio, käyttöaika ja suorituskyky.",
          srcBrandName:"Brändi",
          srcBrand:"Tämän sivun värit ja typografia noudattavat Raikun virallista brändipakettia: Paper, Ink ja Geist.",
          footerLeft:"Itsenäinen yhteisön koontinäyttö. Ei liity Raikuun.",
          chartAria:"Viivakaavio $rkuSOLin lukitusta kokonaisarvosta Yhdysvaltain dollareissa",
          statScore:"Haltijoiden kokonaispisteet",
          statScoreSub:"Kaikkien haltijoiden saldopäivät yhteensä (1 $rkuSOL = 1 piste päivässä), ketjun tarjoumahistoriasta. Kasvaa livenä.",
          liveBadge:"Live",
        },
        cs: {
          snapBadge:"Snímek · 25. lis 2026",
          footerSnap:"SNÍMEK · 25. LIS 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTR STAKINGU",
          langLabel:"Jazyk",
          kicker:"Raiku · Likvidní staking na Solaně",
          heroTitle:"Každý SOL zastakeovaný s Raiku, na očích všem.",
          heroSub:"$rkuSOL je token likvidního stakingu Raiku. Tato veřejná stránka sleduje, kolik SOL je za ním zastakeováno, jakou hodnotu má pool, kolik peněženek ho drží a jak se celek hýbal od spuštění — vše z veřejných, ověřitelných zdrojů.",
          statStaked:"Celkem SOL ve stakingu",
          heroFigSub:"Zastakeováno přes pool validátorů Raiku a reprezentováno $rkuSOL — tokenem, který dál vydělává a zůstává likvidní v celém Solana DeFi.",
          statTvl:"Celková uzamčená hodnota",
          statTvlSub:"Hodnota stakingového poolu v amerických dolarech (DefiLlama).",
          statHolders:"Celkem držitelů",
          statHoldersSub:"Peněženky držící $rkuSOL (Phantom).",
          statSupply:"Nabídka $rkuSOL",
          statSupplySub:"Tokeny v oběhu (Phantom).",
          statApy:"APY stakingu",
          statApySub:"Realizovaný výnos za posledních 10 epoch (Sanctum).",
          statRate:"Směnný kurz",
          statRateSub:"SOL za 1 $rkuSOL, odvozeno ze stake ÷ nabídka.",
          statPrice:"Cena $rkuSOL",
          statPriceSub:"Odvozeno z TVL ÷ nabídka (DefiLlama, Phantom).",
          chartTitle:"Postup stakingu",
          chartTag:"TVL · USD · Denně",
          chartIntro:"Celková uzamčená hodnota poolu, den za dnem, od chvíle, kdy DefiLlama začala sledovat Raiku Staked SOL 19. září 2026.",
          range30:"Posledních 30 dní",
          rangeAll:"Celé období",
          chg30Label:"30denní změna",
          chg7Label:"7denní změna",
          athNow:"Nyní",
          athOf:"historického maxima",
          athHigh:"Historické maximum",
          pointsTitle:"Body držitelů",
          pointsTag:"Farming · Stav",
          pointsStatusTitle:"Zatím žádný oficiální bodový program",
          pointsStatusBody:"K tomuto snímku Raiku neprovozuje žádný veřejný bodový program pro držitele $rkuSOL a žádný součet bodů se oficiálně nikde nezveřejňuje. To, co držitelé dnes vydělávají, je výnos: výše uvedené APY, vyplácené prostřednictvím rostoucího směnného kurzu $rkuSOL. Pokud Raiku oznámí bodový program, objeví se nejprve v oficiálních kanálech Raiku — k jakýmkoli neoficiálním tvrzením o bodech přistupujte opatrně.",
          trackerTitle:"Váš vlastní bodový záznam",
          trackerNote:"Farmíte body na platformách, které odměňují aktivitu $rkuSOL? Veďte průběžný přehled zde. Záznamy žijí jen dokud je tato stránka otevřená — nic se neukládá ani nikam neposílá.",
          platformLabel:"Platforma",
          pointsLabel:"Body",
          noteLabel:"Poznámka (volitelné)",
          addBtn:"Přidat záznam",
          optOther:"Jiné",
          emptyLog:"Zatím žádné záznamy.",
          totalPoints:"Celkem zaznamenaných bodů",
          deleteLabel:"Smazat",
          aboutTitle:"Odkud pochází výnos",
          aboutTag:"$rkuSOL · Výdělky",
          aboutIntro:"Běžný token likvidního stakingu vydělává na inflačních odměnách a v nejlepším případě na MEV. $rkuSOL přidává třetí zdroj: výnosy z aukcí koordinace blockspace Raiku.",
          earn1T:"Odměny za staking",
          earn1B:"SOL zastakeovaný u validátoru Raiku vydělává inflační odměny sítě Solana. Validátor si bere 0% provizi a 0% provizi z MEV, takže odměny jdou celé stakerům.",
          earn2T:"MEV",
          earn2B:"Maximální vytěžitelná hodnota, kterou validátor zachytí při tvorbě bloků, se dělí s poolem, což časem zvyšuje směnný kurz $rkuSOL.",
          earn3T:"Výnosy z aukcí",
          earn3B:"Raiku prodává zaručený blockspace v aukcích Ahead-of-Time (AOT) a Just-in-Time (JIT) obchodním firmám, které potřebují jisté zařazení. Tyto výnosy z koordinace se vracejí držitelům $rkuSOL — poprvé pro LST na Solaně.",
          howTitle:"Stakeujte ve třech krocích",
          howTag:"stake.raiku.com",
          step1:"Otevřete stake.raiku.com a připojte peněženku Solana, například Phantom nebo Solflare.",
          step2:"Zadejte částku SOL a potvrďte. Na oplátku obdržíte $rkuSOL za denní směnný kurz.",
          step3:"Držte $rkuSOL, abyste vydělávali, používejte ho v celém Solana DeFi, nebo ho kdykoli ze stejné stránky převeďte zpět na SOL.",
          stakeBtn:"Stakeovat na stake.raiku.com",
          sourcesTitle:"Zdroje",
          srcLlama:"Dnešní TVL a celá denní historie TVL, včetně historického maxima.",
          srcPhantom:"Počet držitelů a obíhající nabídka mintu $rkuSOL.",
          srcSanctum:"Realizované APY pro $rkuSOL za posledních 10 epoch.",
          srcRaiku:"Oficiální stránka stakingu Raiku — celkem SOL ve stakingu a živý směnný kurz.",
          srcCompass:"Profil validátoru: provize, provozuschopnost a výkon.",
          srcBrandName:"Značka",
          srcBrand:"Barvy a typografie této stránky následují oficiální brand kit Raiku: Paper, Ink a Geist.",
          footerLeft:"Nezávislý komunitní dashboard. Není spojen s Raiku.",
          chartAria:"Spojnicový graf celkové uzamčené hodnoty $rkuSOL v amerických dolarech",
          statScore:"Celkové skóre držitelů",
          statScoreSub:"Zůstatkové dny všech držitelů dohromady (1 $rkuSOL = 1 bod denně), z on-chain historie nabídky. Roste živě.",
          liveBadge:"Živě",
        },
        ro: {
          snapBadge:"Instantaneu · 25 nov 2026",
          footerSnap:"INSTANTANEU · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTRU STAKING",
          langLabel:"Limbă",
          kicker:"Raiku · Staking lichid pe Solana",
          heroTitle:"Fiecare SOL stakat cu Raiku, în fața tuturor.",
          heroSub:"$rkuSOL este tokenul de staking lichid al Raiku. Această pagină publică urmărește cât SOL este stakat în spatele lui, cât valorează pool-ul, câte portofele îl dețin și cum s-a mișcat totalul de la lansare — toate din surse publice, verificabile.",
          statStaked:"Total SOL stakat",
          heroFigSub:"Stakat prin pool-ul de validatori al Raiku și reprezentat de $rkuSOL — un token care continuă să câștige rămânând lichid în tot Solana DeFi.",
          statTvl:"Valoare totală blocată",
          statTvlSub:"Valoarea în dolari americani a pool-ului de staking (DefiLlama).",
          statHolders:"Total deținători",
          statHoldersSub:"Portofele care dețin $rkuSOL (Phantom).",
          statSupply:"Ofertă $rkuSOL",
          statSupplySub:"Tokenuri în circulație (Phantom).",
          statApy:"APY staking",
          statApySub:"Randament realizat în ultimele 10 epoci (Sanctum).",
          statRate:"Curs de schimb",
          statRateSub:"SOL pentru 1 $rkuSOL, derivat din stake ÷ ofertă.",
          statPrice:"Preț $rkuSOL",
          statPriceSub:"Derivat din TVL ÷ ofertă (DefiLlama, Phantom).",
          chartTitle:"Progres staking",
          chartTag:"TVL · USD · Zilnic",
          chartIntro:"Valoarea totală blocată a pool-ului, zi de zi, de când DefiLlama a început să urmărească Raiku Staked SOL pe 19 septembrie 2026.",
          range30:"Ultimele 30 de zile",
          rangeAll:"Tot timpul",
          chg30Label:"Schimbare 30 de zile",
          chg7Label:"Schimbare 7 zile",
          athNow:"Acum",
          athOf:"din maximul istoric",
          athHigh:"Maxim istoric",
          pointsTitle:"Puncte deținători",
          pointsTag:"Farming · Stare",
          pointsStatusTitle:"Încă niciun program oficial de puncte",
          pointsStatusBody:"Până la acest instantaneu, Raiku nu rulează niciun program public de puncte pentru deținătorii $rkuSOL și niciun total de puncte nu este publicat oficial nicăieri. Ceea ce câștigă deținătorii astăzi este randamentul: APY-ul de mai sus, plătit prin cursul de schimb în creștere al $rkuSOL. Dacă Raiku anunță un program de puncte, va apărea mai întâi pe canalele oficiale Raiku — tratați orice afirmație neoficială despre puncte cu prudență.",
          trackerTitle:"Jurnalul tău de puncte",
          trackerNote:"Farmezi puncte pe platforme care recompensează activitatea $rkuSOL? Ține o evidență aici. Intrările trăiesc doar cât timp această pagină este deschisă — nimic nu este stocat sau trimis nicăieri.",
          platformLabel:"Platformă",
          pointsLabel:"Puncte",
          noteLabel:"Notă (opțional)",
          addBtn:"Adaugă intrare",
          optOther:"Altul",
          emptyLog:"Nicio intrare încă.",
          totalPoints:"Total puncte înregistrate",
          deleteLabel:"Șterge",
          aboutTitle:"De unde vine randamentul",
          aboutTag:"$rkuSOL · Câștiguri",
          aboutIntro:"Un token convențional de staking lichid câștigă din recompensele de inflație și cel mult din MEV. $rkuSOL adaugă o a treia sursă: veniturile din licitațiile de coordonare a spațiului de bloc ale Raiku.",
          earn1T:"Recompense de staking",
          earn1B:"SOL-ul stakat la validatorul Raiku câștigă recompensele de inflație ale rețelei Solana. Validatorul ia 0% comision și 0% comision MEV, așa că recompensele merg integral la stakeri.",
          earn2T:"MEV",
          earn2B:"Valoarea maximă extractibilă pe care validatorul o captează în timpul producerii blocurilor este împărțită cu pool-ul, ridicând în timp cursul de schimb al $rkuSOL.",
          earn3T:"Venituri din licitații",
          earn3B:"Raiku vinde spațiu de bloc garantat prin licitații Ahead-of-Time (AOT) și Just-in-Time (JIT) firmelor de tranzacționare care au nevoie de includere sigură. Acele venituri de coordonare se întorc la deținătorii $rkuSOL — o premieră pentru un LST pe Solana.",
          howTitle:"Stakează în trei pași",
          howTag:"stake.raiku.com",
          step1:"Deschide stake.raiku.com și conectează un portofel Solana precum Phantom sau Solflare.",
          step2:"Introdu o sumă de SOL și confirmă. În schimb primești $rkuSOL la cursul zilei.",
          step3:"Păstrează $rkuSOL pentru a câștiga, folosește-l în tot Solana DeFi sau convertește-l înapoi în SOL oricând din aceeași pagină.",
          stakeBtn:"Stakează pe stake.raiku.com",
          sourcesTitle:"Surse",
          srcLlama:"TVL-ul de azi și istoricul zilnic complet al TVL, inclusiv maximul istoric.",
          srcPhantom:"Numărul de deținători și oferta în circulație a mint-ului $rkuSOL.",
          srcSanctum:"APY realizat pentru $rkuSOL în ultimele 10 epoci.",
          srcRaiku:"Pagina oficială de staking a Raiku — total SOL stakat și cursul de schimb live.",
          srcCompass:"Profilul validatorului: comision, timp de funcționare și performanță.",
          srcBrandName:"Brand",
          srcBrand:"Culorile și tipografia acestei pagini urmează kitul oficial de brand Raiku: Paper, Ink și Geist.",
          footerLeft:"Un tablou de bord comunitar independent. Nu este afiliat cu Raiku.",
          chartAria:"Grafic cu linii al valorii totale blocate a $rkuSOL în dolari americani",
          statScore:"Scorul total al deținătorilor",
          statScoreSub:"Zilele de sold ale tuturor deținătorilor împreună (1 $rkuSOL = 1 punct pe zi), din istoricul on-chain al ofertei. Crește live.",
          liveBadge:"Live",
        },
        hu: {
          snapBadge:"Pillanatfelvétel · 2026. nov. 25.",
          footerSnap:"PILLANATFELVÉTEL · 2026. NOV. 25. · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKING-NYILVÁNTARTÁS",
          langLabel:"Nyelv",
          kicker:"Raiku · Likvid staking a Solanán",
          heroTitle:"Minden Raikuval stake-elt SOL, mindenki szeme láttára.",
          heroSub:"Az $rkuSOL a Raiku likvid staking-tokenje. Ez a nyilvános oldal nyomon követi, mennyi SOL van mögötte stake-elve, mennyit ér a pool, hány tárca tartja, és hogyan mozgott az összeg az indulás óta — mindezt nyilvános, ellenőrizhető forrásokból.",
          statStaked:"Összes stake-elt SOL",
          heroFigSub:"A Raiku validátorpoolján keresztül stake-elve, az $rkuSOL képviseli — egy token, amely tovább keres, miközben likvid marad az egész Solana DeFi-ben.",
          statTvl:"Összes zárolt érték",
          statTvlSub:"A staking-pool értéke amerikai dollárban (DefiLlama).",
          statHolders:"Összes tulajdonos",
          statHoldersSub:"$rkuSOL-t tartó tárcák (Phantom).",
          statSupply:"$rkuSOL-kínálat",
          statSupplySub:"Forgalomban lévő tokenek (Phantom).",
          statApy:"Staking-APY",
          statApySub:"Az elmúlt 10 epochban realizált hozam (Sanctum).",
          statRate:"Árfolyam",
          statRateSub:"SOL 1 $rkuSOL-ért, a stake ÷ kínálatból levezetve.",
          statPrice:"$rkuSOL-ár",
          statPriceSub:"A TVL ÷ kínálatból levezetve (DefiLlama, Phantom).",
          chartTitle:"Staking-előrehaladás",
          chartTag:"TVL · USD · Naponta",
          chartIntro:"A pool összes zárolt értéke, napról napra, amióta a DefiLlama 2026. szeptember 19-én elkezdte követni a Raiku Staked SOL-t.",
          range30:"Utolsó 30 nap",
          rangeAll:"Teljes időszak",
          chg30Label:"30 napos változás",
          chg7Label:"7 napos változás",
          athNow:"Most",
          athOf:"a mindenkori csúcsból",
          athHigh:"Mindenkori csúcs",
          pointsTitle:"Tulajdonosi pontok",
          pointsTag:"Farming · Állapot",
          pointsStatusTitle:"Még nincs hivatalos pontprogram",
          pointsStatusBody:"E pillanatfelvételig a Raiku nem futtat nyilvános pontprogramot az $rkuSOL-tulajdonosoknak, és sehol nem tesz közzé hivatalosan pontösszesítést. Amit a tulajdonosok ma keresnek, az a hozam: a fenti APY, amelyet az $rkuSOL emelkedő árfolyamán keresztül fizetnek. Ha a Raiku pontprogramot jelent be, az először a Raiku hivatalos csatornáin jelenik meg — minden nem hivatalos pontállítást óvatosan kezelj.",
          trackerTitle:"A saját pontnaplód",
          trackerNote:"Pontokat farmolsz olyan platformokon, amelyek jutalmazzák az $rkuSOL-aktivitást? Vezess itt futó nyilvántartást. A bejegyzések csak addig élnek, amíg ez az oldal nyitva van — semmi nem tárolódik és nem küldődik sehová.",
          platformLabel:"Platform",
          pointsLabel:"Pontok",
          noteLabel:"Megjegyzés (opcionális)",
          addBtn:"Bejegyzés hozzáadása",
          optOther:"Egyéb",
          emptyLog:"Még nincs bejegyzés.",
          totalPoints:"Összes naplózott pont",
          deleteLabel:"Törlés",
          aboutTitle:"Honnan jön a hozam",
          aboutTag:"$rkuSOL · Bevételek",
          aboutIntro:"Egy hagyományos likvid staking-token inflációs jutalmakból és legfeljebb MEV-ből keres. Az $rkuSOL egy harmadik forrást tesz rá: a Raiku blokktér-koordinációs aukcióinak bevételét.",
          earn1T:"Staking-jutalmak",
          earn1B:"A Raiku validátoránál stake-elt SOL a Solana hálózat inflációs jutalmait keresi. A validátor 0% jutalékot és 0% MEV-jutalékot vesz el, így a jutalmak teljes egészében a stakerekhez kerülnek.",
          earn2T:"MEV",
          earn2B:"A maximálisan kinyerhető érték, amelyet a validátor a blokkok előállítása során megragad, megoszlik a poollal, idővel emelve az $rkuSOL árfolyamát.",
          earn3T:"Aukciós bevételek",
          earn3B:"A Raiku garantált blokkteret ad el Ahead-of-Time (AOT) és Just-in-Time (JIT) aukciókon olyan kereskedőcégeknek, amelyeknek biztos bekerülés kell. Az a koordinációs bevétel visszatér az $rkuSOL-tulajdonosokhoz — elsőként egy Solana-LST-nél.",
          howTitle:"Stake-elj három lépésben",
          howTag:"stake.raiku.com",
          step1:"Nyisd meg a stake.raiku.com oldalt, és csatlakoztass egy Solana-tárcát, például Phantomot vagy Solflare-t.",
          step2:"Adj meg egy SOL-összeget, és erősítsd meg. Cserébe $rkuSOL-t kapsz a napi árfolyamon.",
          step3:"Tartsd meg az $rkuSOL-t, hogy keress, használd az egész Solana DeFi-ben, vagy bármikor váltsd vissza SOL-ra ugyanarról az oldalról.",
          stakeBtn:"Stake-elj a stake.raiku.com-on",
          sourcesTitle:"Források",
          srcLlama:"A mai TVL és a teljes napi TVL-történet, a mindenkori csúccsal együtt.",
          srcPhantom:"Az $rkuSOL-mint tulajdonosainak száma és forgalomban lévő kínálata.",
          srcSanctum:"Az $rkuSOL realizált APY-je az elmúlt 10 epochban.",
          srcRaiku:"A Raiku hivatalos staking-oldala — összes stake-elt SOL és az élő árfolyam.",
          srcCompass:"Validátorprofil: jutalék, üzemidő és teljesítmény.",
          srcBrandName:"Márka",
          srcBrand:"Ennek az oldalnak a színei és tipográfiája a Raiku hivatalos márkacsomagját követi: Paper, Ink és Geist.",
          footerLeft:"Független közösségi irányítópult. Nem kapcsolódik a Raikuhoz.",
          chartAria:"Az $rkuSOL összes zárolt értékének vonaldiagramja amerikai dollárban",
          statScore:"Tulajdonosok összpontszáma",
          statScoreSub:"Minden tulajdonos egyenleg-napjai együtt (1 $rkuSOL = napi 1 pont), a láncon lévő kínálattörténetből. Élőben nő.",
          liveBadge:"Élő",
        },
        bg: {
          snapBadge:"Моментна снимка · 25 ное 2026",
          footerSnap:"МОМЕНТНА СНИМКА · 25 НОЕ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · РЕГИСТЪР ЗА СТЕЙКИНГ",
          langLabel:"Език",
          kicker:"Raiku · Ликвиден стейкинг на Solana",
          heroTitle:"Всеки SOL, стейкнат с Raiku, пред очите на всички.",
          heroSub:"$rkuSOL е токенът за ликвиден стейкинг на Raiku. Тази публична страница следи колко SOL е стейкнат зад него, колко струва пулът, колко портфейла го държат и как се е движила сумата от старта — всичко от публични, проверими източници.",
          statStaked:"Общо SOL в стейкинг",
          heroFigSub:"Стейкнат чрез пула от валидатори на Raiku и представен от $rkuSOL — токен, който продължава да печели, оставайки ликвиден в цялото Solana DeFi.",
          statTvl:"Обща заключена стойност",
          statTvlSub:"Стойността на пула за стейкинг в щатски долари (DefiLlama).",
          statHolders:"Общо притежатели",
          statHoldersSub:"Портфейли, държащи $rkuSOL (Phantom).",
          statSupply:"Предлагане на $rkuSOL",
          statSupplySub:"Токени в обращение (Phantom).",
          statApy:"APY на стейкинга",
          statApySub:"Реализирана доходност за последните 10 епохи (Sanctum).",
          statRate:"Обменен курс",
          statRateSub:"SOL за 1 $rkuSOL, изведено от стейк ÷ предлагане.",
          statPrice:"Цена на $rkuSOL",
          statPriceSub:"Изведено от TVL ÷ предлагане (DefiLlama, Phantom).",
          chartTitle:"Напредък на стейкинга",
          chartTag:"TVL · USD · Дневно",
          chartIntro:"Общата заключена стойност на пула, ден след ден, откакто DefiLlama започна да следи Raiku Staked SOL на 19 септември 2026 г.",
          range30:"Последните 30 дни",
          rangeAll:"Цялото време",
          chg30Label:"Промяна за 30 дни",
          chg7Label:"Промяна за 7 дни",
          athNow:"Сега",
          athOf:"от историческия връх",
          athHigh:"Исторически връх",
          pointsTitle:"Точки на притежателите",
          pointsTag:"Фарминг · Състояние",
          pointsStatusTitle:"Все още няма официална програма за точки",
          pointsStatusBody:"Към тази снимка Raiku не управлява публична програма за точки за притежателите на $rkuSOL и никъде официално не се публикува обща сума точки. Това, което притежателите печелят днес, е доходност: APY-то по-горе, изплащано чрез нарастващия обменен курс на $rkuSOL. Ако Raiku обяви програма за точки, тя ще се появи първо в официалните канали на Raiku — отнасяйте се предпазливо към всякакви неофициални твърдения за точки.",
          trackerTitle:"Вашият собствен дневник с точки",
          trackerNote:"Фармите точки на платформи, които награждават активност с $rkuSOL? Водете текуща сметка тук. Записите живеят само докато тази страница е отворена — нищо не се запазва и не се изпраща никъде.",
          platformLabel:"Платформа",
          pointsLabel:"Точки",
          noteLabel:"Бележка (по желание)",
          addBtn:"Добави запис",
          optOther:"Друго",
          emptyLog:"Все още няма записи.",
          totalPoints:"Общо записани точки",
          deleteLabel:"Изтрий",
          aboutTitle:"Откъде идва доходността",
          aboutTag:"$rkuSOL · Печалби",
          aboutIntro:"Обикновеният токен за ликвиден стейкинг печели от инфлационни награди и в най-добрия случай от MEV. $rkuSOL добавя трети източник: приходи от аукционите на Raiku за координация на блоково пространство.",
          earn1T:"Награди за стейкинг",
          earn1B:"SOL, стейкнат при валидатора на Raiku, печели инфлационните награди на мрежата Solana. Валидаторът взима 0% комисиона и 0% комисиона от MEV, така че наградите отиват изцяло при стейкърите.",
          earn2T:"MEV",
          earn2B:"Максималната извличаема стойност, която валидаторът улавя при производството на блокове, се споделя с пула, повишавайки обменния курс на $rkuSOL с времето.",
          earn3T:"Приходи от аукциони",
          earn3B:"Raiku продава гарантирано блоково пространство чрез аукциони Ahead-of-Time (AOT) и Just-in-Time (JIT) на търговски фирми, които се нуждаят от сигурно включване. Тези приходи от координация се връщат при притежателите на $rkuSOL — за първи път за LST на Solana.",
          howTitle:"Стейквайте в три стъпки",
          howTag:"stake.raiku.com",
          step1:"Отворете stake.raiku.com и свържете портфейл на Solana като Phantom или Solflare.",
          step2:"Въведете сума SOL и потвърдете. В замяна получавате $rkuSOL по курса за деня.",
          step3:"Дръжте $rkuSOL, за да печелите, използвайте го в цялото Solana DeFi или го върнете в SOL по всяко време от същата страница.",
          stakeBtn:"Стейквайте на stake.raiku.com",
          sourcesTitle:"Източници",
          srcLlama:"Днешният TVL и цялата дневна история на TVL, включително историческия връх.",
          srcPhantom:"Брой притежатели и предлагане в обращение на минта $rkuSOL.",
          srcSanctum:"Реализирано APY за $rkuSOL за последните 10 епохи.",
          srcRaiku:"Официалната страница за стейкинг на Raiku — общо SOL в стейкинг и обменният курс на живо.",
          srcCompass:"Профил на валидатора: комисиона, време на работа и производителност.",
          srcBrandName:"Марка",
          srcBrand:"Цветовете и типографията на тази страница следват официалния пакет на марката Raiku: Paper, Ink и Geist.",
          footerLeft:"Независим общностен табло. Не е свързано с Raiku.",
          chartAria:"Линейна диаграма на общата заключена стойност на $rkuSOL в щатски долари",
          statScore:"Общ резултат на притежателите",
          statScoreSub:"Дните на баланс на всички притежатели заедно (1 $rkuSOL = 1 точка на ден), от историята на предлагането във веригата. Расте на живо.",
          liveBadge:"На живо",
        },
        sr: {
          snapBadge:"Снимак · 25. нов 2026.",
          footerSnap:"СНИМАК · 25. НОВ 2026. · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · РЕГИСТАР СТЕЈКИНГА",
          langLabel:"Језик",
          kicker:"Raiku · Ликвидни стејкинг на Солани",
          heroTitle:"Сваки SOL стејкован са Raiku, пред очима свих.",
          heroSub:"$rkuSOL је токен ликвидног стејкинга Raiku. Ова јавна страница прати колико је SOL стејковано иза њега, колико вреди пул, колико новчаника га држи и како се збир кретао од покретања — све из јавних, проверљивих извора.",
          statStaked:"Укупно SOL у стејкингу",
          heroFigSub:"Стејковано преко пула валидатора Raiku и представљено $rkuSOL-ом — токеном који наставља да зарађује остајући ликвидан у целом Solana DeFi.",
          statTvl:"Укупна закључана вредност",
          statTvlSub:"Вредност пула за стејкинг у америчким доларима (DefiLlama).",
          statHolders:"Укупно власника",
          statHoldersSub:"Новчаници који држе $rkuSOL (Phantom).",
          statSupply:"Понуда $rkuSOL",
          statSupplySub:"Токени у оптицају (Phantom).",
          statApy:"APY стејкинга",
          statApySub:"Остварени принос у последњих 10 епоха (Sanctum).",
          statRate:"Курс замене",
          statRateSub:"SOL за 1 $rkuSOL, изведено из стејк ÷ понуда.",
          statPrice:"Цена $rkuSOL",
          statPriceSub:"Изведено из TVL ÷ понуда (DefiLlama, Phantom).",
          chartTitle:"Напредак стејкинга",
          chartTag:"TVL · USD · Дневно",
          chartIntro:"Укупна закључана вредност пула, дан за даном, откако је DefiLlama почела да прати Raiku Staked SOL 19. септембра 2026.",
          range30:"Последњих 30 дана",
          rangeAll:"Све време",
          chg30Label:"Промена за 30 дана",
          chg7Label:"Промена за 7 дана",
          athNow:"Сада",
          athOf:"од историјског врха",
          athHigh:"Историјски врх",
          pointsTitle:"Поени власника",
          pointsTag:"Фарминг · Статус",
          pointsStatusTitle:"Још нема званичног програма поена",
          pointsStatusBody:"До овог снимка, Raiku не води јавни програм поена за власнике $rkuSOL и ниједан збир поена се званично нигде не објављује. Оно што власници данас зарађују је принос: APY изнад, који се исплаћује кроз растући курс замене $rkuSOL. Ако Raiku најави програм поена, појавиће се прво на званичним каналима Raiku — према свакој незваничној тврдњи о поенима поступајте опрезно.",
          trackerTitle:"Ваш сопствени дневник поена",
          trackerNote:"Фармате поене на платформама које награђују активност $rkuSOL? Водите текући рачун овде. Уноси живе само док је ова страница отворена — ништа се не чува и не шаље нигде.",
          platformLabel:"Платформа",
          pointsLabel:"Поени",
          noteLabel:"Белешка (опционо)",
          addBtn:"Додај унос",
          optOther:"Друго",
          emptyLog:"Још нема уноса.",
          totalPoints:"Укупно уписаних поена",
          deleteLabel:"Обриши",
          aboutTitle:"Одакле долази принос",
          aboutTag:"$rkuSOL · Зарада",
          aboutIntro:"Обичан токен ликвидног стејкинга зарађује од инфлационих награда и у најбољем случају од MEV. $rkuSOL додаје трећи извор: приход од аукција Raiku за координацију блок-простора.",
          earn1T:"Награде за стејкинг",
          earn1B:"SOL стејкован код валидатора Raiku зарађује инфлационе награде мреже Solana. Валидатор узима 0% провизије и 0% провизије од MEV, тако да награде у потпуности иду стејкерима.",
          earn2T:"MEV",
          earn2B:"Максимална извуцива вредност коју валидатор ухвати током производње блокова дели се са пулом, подижући курс замене $rkuSOL током времена.",
          earn3T:"Приход од аукција",
          earn3B:"Raiku продаје гарантовани блок-простор кроз аукције Ahead-of-Time (AOT) и Just-in-Time (JIT) трговачким фирмама којима је потребно сигурно укључивање. Тај приход од координације враћа се власницима $rkuSOL — први пут за LST на Солани.",
          howTitle:"Стејкујте у три корака",
          howTag:"stake.raiku.com",
          step1:"Отворите stake.raiku.com и повежите новчаник Solana као што су Phantom или Solflare.",
          step2:"Унесите износ SOL и потврдите. Заузврат добијате $rkuSOL по дневном курсу замене.",
          step3:"Држите $rkuSOL да бисте зарађивали, користите га у целом Solana DeFi или га вратите у SOL у било ком тренутку са исте странице.",
          stakeBtn:"Стејкујте на stake.raiku.com",
          sourcesTitle:"Извори",
          srcLlama:"Данашњи TVL и цела дневна историја TVL, укључујући историјски врх.",
          srcPhantom:"Број власника и понуда у оптицају минта $rkuSOL.",
          srcSanctum:"Остварени APY за $rkuSOL у последњих 10 епоха.",
          srcRaiku:"Званична страница за стејкинг Raiku — укупно SOL у стејкингу и курс замене уживо.",
          srcCompass:"Профил валидатора: провизија, време рада и учинак.",
          srcBrandName:"Бренд",
          srcBrand:"Боје и типографија ове странице прате званични пакет бренда Raiku: Paper, Ink и Geist.",
          footerLeft:"Независна табла заједнице. Није повезана са Raiku.",
          chartAria:"Линијски графикон укупне закључане вредности $rkuSOL у америчким доларима",
          statScore:"Укупан резултат власника",
          statScoreSub:"Дани стања свих власника заједно (1 $rkuSOL = 1 поен дневно), из историје понуде у ланцу. Расте уживо.",
          liveBadge:"Уживо",
        },
        hr: {
          snapBadge:"Snimka · 25. stu 2026.",
          footerSnap:"SNIMKA · 25. STU 2026. · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTAR STAKINGA",
          langLabel:"Jezik",
          kicker:"Raiku · Likvidni staking na Solani",
          heroTitle:"Svaki SOL stakean s Raiku, pred očima svih.",
          heroSub:"$rkuSOL je token likvidnog stakinga Raiku. Ova javna stranica prati koliko je SOL stakeano iza njega, koliko vrijedi pool, koliko ga novčanika drži i kako se zbroj kretao od pokretanja — sve iz javnih, provjerljivih izvora.",
          statStaked:"Ukupno SOL u stakingu",
          heroFigSub:"Stakeano preko poola validatora Raiku i predstavljeno $rkuSOL-om — tokenom koji nastavlja zarađivati ostajući likvidan u cijelom Solana DeFi.",
          statTvl:"Ukupna zaključana vrijednost",
          statTvlSub:"Vrijednost poola za staking u američkim dolarima (DefiLlama).",
          statHolders:"Ukupno vlasnika",
          statHoldersSub:"Novčanici koji drže $rkuSOL (Phantom).",
          statSupply:"Ponuda $rkuSOL",
          statSupplySub:"Tokeni u optjecaju (Phantom).",
          statApy:"APY stakinga",
          statApySub:"Ostvareni prinos u posljednjih 10 epoha (Sanctum).",
          statRate:"Tečaj zamjene",
          statRateSub:"SOL za 1 $rkuSOL, izvedeno iz stake ÷ ponuda.",
          statPrice:"Cijena $rkuSOL",
          statPriceSub:"Izvedeno iz TVL ÷ ponuda (DefiLlama, Phantom).",
          chartTitle:"Napredak stakinga",
          chartTag:"TVL · USD · Dnevno",
          chartIntro:"Ukupna zaključana vrijednost poola, dan za danom, otkako je DefiLlama počela pratiti Raiku Staked SOL 19. rujna 2026.",
          range30:"Posljednjih 30 dana",
          rangeAll:"Sve vrijeme",
          chg30Label:"Promjena za 30 dana",
          chg7Label:"Promjena za 7 dana",
          athNow:"Sada",
          athOf:"od povijesnog vrha",
          athHigh:"Povijesni vrh",
          pointsTitle:"Bodovi vlasnika",
          pointsTag:"Farming · Status",
          pointsStatusTitle:"Još nema službenog programa bodova",
          pointsStatusBody:"Do ove snimke, Raiku ne vodi javni program bodova za vlasnike $rkuSOL i nijedan zbroj bodova službeno se nigdje ne objavljuje. Ono što vlasnici danas zarađuju je prinos: APY iznad, koji se isplaćuje kroz rastući tečaj zamjene $rkuSOL. Ako Raiku najavi program bodova, pojavit će se prvo na službenim kanalima Raiku — prema svakoj neslužbenoj tvrdnji o bodovima postupajte oprezno.",
          trackerTitle:"Vaš vlastiti dnevnik bodova",
          trackerNote:"Farmate bodove na platformama koje nagrađuju aktivnost $rkuSOL? Vodite tekući račun ovdje. Unosi žive samo dok je ova stranica otvorena — ništa se ne sprema i ne šalje nigdje.",
          platformLabel:"Platforma",
          pointsLabel:"Bodovi",
          noteLabel:"Bilješka (opcionalno)",
          addBtn:"Dodaj unos",
          optOther:"Ostalo",
          emptyLog:"Još nema unosa.",
          totalPoints:"Ukupno upisanih bodova",
          deleteLabel:"Obriši",
          aboutTitle:"Odakle dolazi prinos",
          aboutTag:"$rkuSOL · Zarada",
          aboutIntro:"Običan token likvidnog stakinga zarađuje od inflacijskih nagrada i u najboljem slučaju od MEV. $rkuSOL dodaje treći izvor: prihod od aukcija Raiku za koordinaciju blok-prostora.",
          earn1T:"Nagrade za staking",
          earn1B:"SOL stakean kod validatora Raiku zarađuje inflacijske nagrade mreže Solana. Validator uzima 0% provizije i 0% provizije od MEV, tako da nagrade u potpunosti idu stakerima.",
          earn2T:"MEV",
          earn2B:"Maksimalna izvlačiva vrijednost koju validator uhvati tijekom proizvodnje blokova dijeli se s poolom, podižući tečaj zamjene $rkuSOL tijekom vremena.",
          earn3T:"Prihod od aukcija",
          earn3B:"Raiku prodaje zajamčeni blok-prostor kroz aukcije Ahead-of-Time (AOT) i Just-in-Time (JIT) trgovačkim tvrtkama kojima je potrebno sigurno uključivanje. Taj prihod od koordinacije vraća se vlasnicima $rkuSOL — prvi put za LST na Solani.",
          howTitle:"Stakeajte u tri koraka",
          howTag:"stake.raiku.com",
          step1:"Otvorite stake.raiku.com i povežite novčanik Solana kao što su Phantom ili Solflare.",
          step2:"Unesite iznos SOL i potvrdite. Zauzvrat dobivate $rkuSOL po dnevnom tečaju zamjene.",
          step3:"Držite $rkuSOL da biste zarađivali, koristite ga u cijelom Solana DeFi ili ga vratite u SOL u bilo kojem trenutku s iste stranice.",
          stakeBtn:"Stakeajte na stake.raiku.com",
          sourcesTitle:"Izvori",
          srcLlama:"Današnji TVL i cijela dnevna povijest TVL, uključujući povijesni vrh.",
          srcPhantom:"Broj vlasnika i ponuda u optjecaju minta $rkuSOL.",
          srcSanctum:"Ostvareni APY za $rkuSOL u posljednjih 10 epoha.",
          srcRaiku:"Službena stranica za staking Raiku — ukupno SOL u stakingu i tečaj zamjene uživo.",
          srcCompass:"Profil validatora: provizija, vrijeme rada i učinak.",
          srcBrandName:"Brend",
          srcBrand:"Boje i tipografija ove stranice prate službeni paket brenda Raiku: Paper, Ink i Geist.",
          footerLeft:"Neovisna ploča zajednice. Nije povezana s Raiku.",
          chartAria:"Linijski grafikon ukupne zaključane vrijednosti $rkuSOL u američkim dolarima",
          statScore:"Ukupan rezultat vlasnika",
          statScoreSub:"Dani stanja svih vlasnika zajedno (1 $rkuSOL = 1 bod dnevno), iz povijesti ponude u lancu. Raste uživo.",
          liveBadge:"Uživo",
        },
        my: {
          snapBadge:"ဓာတ်ပုံအချိန် · 25 နို 2026",
          footerSnap:"ဓာတ်ပုံအချိန် · 25 နို 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · စတိတ်ကင်းစာရင်း",
          langLabel:"ဘာသာ",
          kicker:"Raiku · Solana တွင် အရည်စတိတ်ကင်း",
          heroTitle:"Raiku နှင့် စတိတ်လုပ်ထားသော SOL တိုင်း၊ အားလုံးရှေ့တွင်။",
          heroSub:"$rkuSOL သည် Raiku ၏ အရည်စတိတ်ကင်း တိုကင်ဖြစ်သည်။ ဤအများပြည်သူစာမျက်နှာသည် ၎င်းနောက်တွင် SOL မည်မျှ စတိတ်လုပ်ထားသည်၊ pool တန်ဖိုးမည်မျှ၊ ပိုက်ဆံအိတ် မည်မျှ ကိုင်ထားသည်၊ စတင်ချိန်မှစ၍ စုစုပေါင်း မည်သို့ရွေ့လျားခဲ့သည်ကို ခြေရာခံသည် — အားလုံး အများပြည်သူ၊ အတည်ပြုနိုင်သော ရင်းမြစ်များမှဖြစ်သည်။",
          statStaked:"စုစုပေါင်း စတိတ်လုပ်ထားသော SOL",
          heroFigSub:"Raiku ၏ validator pool မှတစ်ဆင့် စတိတ်လုပ်ထားပြီး $rkuSOL ဖြင့် ကိုယ်စားပြုသည် — Solana DeFi တစ်လျှောက် အရည်အဖြစ် ကျန်ရင်း ဆက်လက်ဝင်ငွေရနေသော တိုကင်။",
          statTvl:"စုစုပေါင်း လော့ခ်ချထားသောတန်ဖိုး",
          statTvlSub:"စတိတ်ကင်း pool ၏ အမေရိကန်ဒေါ်လာ တန်ဖိုး (DefiLlama)။",
          statHolders:"စုစုပေါင်း ကိုင်ထားသူများ",
          statHoldersSub:"$rkuSOL ကိုင်ထားသော ပိုက်ဆံအိတ်များ (Phantom)။",
          statSupply:"$rkuSOL ထောက်ပံ့မှု",
          statSupplySub:"လည်ပတ်နေသော တိုကင်များ (Phantom)။",
          statApy:"စတိတ်ကင်း APY",
          statApySub:"နောက်ဆုံး epoch 10 ခုတွင် ရရှိသောအထွက်နှုန်း (Sanctum)။",
          statRate:"လဲလှယ်နှုန်း",
          statRateSub:"1 $rkuSOL အတွက် SOL၊ စတိတ်ကင်း ÷ ထောက်ပံ့မှုမှ။",
          statPrice:"$rkuSOL စျေး",
          statPriceSub:"TVL ÷ ထောက်ပံ့မှုမှ (DefiLlama, Phantom)။",
          chartTitle:"စတိတ်ကင်း တိုးတက်မှု",
          chartTag:"TVL · USD · နေ့စဉ်",
          chartIntro:"DefiLlama သည် 2026 စက်တင်ဘာ 19 တွင် Raiku Staked SOL ကို စတင်ခြေရာခံခဲ့ချိန်မှစ၍ pool ၏ စုစုပေါင်း လော့ခ်ချထားသောတန်ဖိုး၊ နေ့တိုင်း။",
          range30:"နောက်ဆုံး 30 ရက်",
          rangeAll:"အချိန်အားလုံး",
          chg30Label:"30-ရက် ပြောင်းလဲမှု",
          chg7Label:"7-ရက် ပြောင်းလဲမှု",
          athNow:"ယခု",
          athOf:"အချိန်အားလုံးအမြင့်ဆုံး၏",
          athHigh:"အချိန်အားလုံးအမြင့်ဆုံး",
          pointsTitle:"ကိုင်ထားသူ အမှတ်များ",
          pointsTag:"ဖာမင်း · အခြေအနေ",
          pointsStatusTitle:"တရားဝင် အမှတ်အစီအစဉ် မရှိသေးပါ",
          pointsStatusBody:"ဤဓာတ်ပုံအချိန်အထိ Raiku သည် $rkuSOL ကိုင်ထားသူများအတွက် အများပြည်သူ အမှတ်အစီအစဉ်ကို မလည်ပတ်ပါ၊ အမှတ်စုစုပေါင်းကိုလည်း မည်သည့်နေရာတွင်မျှ တရားဝင်မထုတ်ပြန်ပါ။ ကိုင်ထားသူများ ယနေ့ရရှိသည်မှာ အထွက်နှုန်းဖြစ်သည် — အထက်ပါ APY၊ မြင့်တက်နေသော $rkuSOL လဲလှယ်နှုန်းမှတစ်ဆင့် ပေးချေသည်။ Raiku အမှတ်အစီအစဉ်ကို ကြေညာပါက ၎င်းသည် Raiku ၏ တရားဝင် channel များတွင် ဦးစွာပေါ်လာမည် — တရားဝင်မဟုတ်သော အမှတ်တောင်းဆိုမှုတိုင်းကို သတိဖြင့် ကြည့်ပါ။",
          trackerTitle:"သင့်ကိုယ်ပိုင် အမှတ်မှတ်တမ်း",
          trackerNote:"$rkuSOL လုပ်ဆောင်ချက်ကို ဆုချသော platform များတွင် အမှတ်ဖာမ်းနေပါသလား။ ဤနေရာတွင် ဆက်လက်ရေတွက်မှု ထားပါ။ မှတ်တမ်းများသည် ဤစာမျက်နှာ ဖွင့်ထားချိန်သာ ရှိသည် — မည်သည့်အရာမျှ မသိမ်းဆည်းပါ၊ မည်သည့်နေရာသို့မျှ မပို့ပါ။",
          platformLabel:"Platform",
          pointsLabel:"အမှတ်များ",
          noteLabel:"မှတ်ချက် (ရွေးချယ်နိုင်)",
          addBtn:"မှတ်တမ်းထည့်ရန်",
          optOther:"အခြား",
          emptyLog:"မှတ်တမ်းမရှိသေးပါ။",
          totalPoints:"စုစုပေါင်း မှတ်ထားသောအမှတ်",
          deleteLabel:"ဖျက်ရန်",
          aboutTitle:"အထွက်နှုန်း မည်သည့်နေရာမှလာသနည်း",
          aboutTag:"$rkuSOL · ဝင်ငွေ",
          aboutIntro:"ရိုးရာ အရည်စတိတ်ကင်း တိုကင်သည် ငွေကြေးဖောင်းပွဆုများမှနှင့် အများဆုံး MEV မှ ဝင်ငွေရသည်။ $rkuSOL သည် တတိယရင်းမြစ်ကို ထည့်သည် — Raiku ၏ blockspace ညှိနှိုင်းလေလံဝင်ငွေ။",
          earn1T:"စတိတ်ကင်းဆုများ",
          earn1B:"Raiku ၏ validator နှင့် စတိတ်လုပ်ထားသော SOL သည် Solana ကွန်ရက်၏ ငွေကြေးဖောင်းပွဆုများကို ရရှိသည်။ Validator သည် 0% ကော်မရှင်နှင့် 0% MEV ကော်မရှင်ယူသောကြောင့် ဆုများသည် စတိတ်ကာများထံ အပြည့်အဝ သွားသည်။",
          earn2T:"MEV",
          earn2B:"Block များထုတ်လုပ်စဉ် validator ဖမ်းယူသော အများဆုံးထုတ်ယူနိုင်သောတန်ဖိုးကို pool နှင့် မျှဝေပြီး $rkuSOL လဲလှယ်နှုန်းကို အချိန်ကြာလာသည်နှင့်အမျှ မြှင့်တင်သည်။",
          earn3T:"လေလံဝင်ငွေ",
          earn3B:"Raiku သည် အာမခံသော blockspace ကို Ahead-of-Time (AOT) နှင့် Just-in-Time (JIT) လေလံများမှတစ်ဆင့် သေချာစွာ ထည့်သွင်းရန် လိုအပ်သော ကုန်သွယ်ကုမ္ပဏီများသို့ ရောင်းချသည်။ ထိုညှိနှိုင်းဝင်ငွေသည် $rkuSOL ကိုင်ထားသူများထံ ပြန်သွားသည် — Solana LST အတွက် ပထမဆုံးဖြစ်သည်။",
          howTitle:"အဆင့် 3 ဆင့်တွင် စတိတ်လုပ်ရန်",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com ကို ဖွင့်ပြီး Phantom သို့မဟုတ် Solflare ကဲ့သို့ Solana ပိုက်ဆံအိတ်ကို ချိတ်ဆက်ပါ။",
          step2:"စတိတ်လုပ်ရန် SOL ပမာဏကို ထည့်သွင်း၍ အတည်ပြုပါ။ အပြန်တွင် ထိုနေ့၏ လဲလှယ်နှုန်းဖြင့် $rkuSOL ရရှိမည်။",
          step3:"ဝင်ငွေရရန် $rkuSOL ကို ကိုင်ထားပါ၊ Solana DeFi တွင် သုံးပါ၊ သို့မဟုတ် ထိုစာမျက်နှာမှပင် အချိန်မရွေး SOL သို့ ပြန်ပြောင်းပါ။",
          stakeBtn:"stake.raiku.com တွင် စတိတ်လုပ်ရန်",
          sourcesTitle:"ရင်းမြစ်များ",
          srcLlama:"ယနေ့၏ TVL နှင့် အချိန်အားလုံးအမြင့်ဆုံးအပါအဝင် နေ့စဉ် TVL သမိုင်းအပြည့်အစုံ။",
          srcPhantom:"$rkuSOL mint ၏ ကိုင်ထားသူ အရေအတွက်နှင့် လည်ပတ်နေသော ထောက်ပံ့မှု။",
          srcSanctum:"နောက်ဆုံး epoch 10 ခုတွင် $rkuSOL အတွက် ရရှိသော APY။",
          srcRaiku:"Raiku ၏ တရားဝင် စတိတ်ကင်းစာမျက်နှာ — စုစုပေါင်း စတိတ်လုပ်ထားသော SOL နှင့် တိုက်ရိုက် လဲလှယ်နှုန်း။",
          srcCompass:"Validator ပရိုဖိုင် — ကော်မရှင်၊ uptime နှင့် စွမ်းဆောင်ရည်။",
          srcBrandName:"အမှတ်တံဆိပ်",
          srcBrand:"ဤစာမျက်နှာ၏ အရောင်များနှင့် စာလုံးပုံစံသည် Raiku ၏ တရားဝင် အမှတ်တံဆိပ် kit ကို လိုက်နာသည် — Paper, Ink နှင့် Geist။",
          footerLeft:"လွတ်လပ်သော အသိုင်းအဝိုင်း dashboard။ Raiku နှင့် မသက်ဆိုင်ပါ။",
          chartAria:"အမေရိကန်ဒေါ်လာဖြင့် $rkuSOL စုစုပေါင်း လော့ခ်ချထားသောတန်ဖိုး၏ မျဉ်းဇယား",
          statScore:"ကိုင်ထားသူများ၏ စုစုပေါင်း အမှတ်",
          statScoreSub:"ကိုင်ထားသူအားလုံး၏ လက်ကျန်-ရက်များ စုပေါင်း (1 $rkuSOL = တစ်ရက် 1 အမှတ်)၊ on-chain ထောက်ပံ့မှု သမိုင်းမှ။ တိုက်ရိုက် တိုးပွားသည်။",
          liveBadge:"တိုက်ရိုက်",
        },
        km: {
          snapBadge:"រូបភាពថត · 25 វិច្ឆិកា 2026",
          footerSnap:"រូបភាពថត · 25 វិច្ឆិកា 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · បញ្ជី STAKING",
          langLabel:"ភាសា",
          kicker:"Raiku · Staking រាវនៅ Solana",
          heroTitle:"រាល់ SOL ដែលបាន stake ជាមួយ Raiku នៅចំពោះមុខគ្រប់គ្នា។",
          heroSub:"$rkuSOL គឺជា token staking រាវរបស់ Raiku។ ទំព័រសាធារណៈនេះតាមដានថា SOL ប៉ុន្មានត្រូវបាន stake នៅពីក្រោយវា pool មានតម្លៃប៉ុន្មាន កាបូបប៉ុន្មានកាន់វា និងសរុបបានផ្លាស់ទីយ៉ាងណាចាប់តាំងពីការចាប់ផ្តើម — ទាំងអស់ពីប្រភពសាធារណៈដែលអាចផ្ទៀងផ្ទាត់បាន។",
          statStaked:"SOL សរុបដែលបាន stake",
          heroFigSub:"បាន stake តាមរយៈ pool validator របស់ Raiku និងតំណាងដោយ $rkuSOL — token ដែលបន្តរកចំណូលខណៈនៅតែរាវនៅទូទាំង Solana DeFi។",
          statTvl:"តម្លៃសរុបដែលបានចាក់សោ",
          statTvlSub:"តម្លៃជាដុល្លារអាមេរិកនៃ pool staking (DefiLlama)។",
          statHolders:"អ្នកកាន់សរុប",
          statHoldersSub:"កាបូបដែលកាន់ $rkuSOL (Phantom)។",
          statSupply:"ការផ្គត់ផ្គង់ $rkuSOL",
          statSupplySub:"Token កំពុងចរាចរ (Phantom)។",
          statApy:"APY staking",
          statApySub:"ទិន្នផលដែលបានសម្រេចក្នុង 10 epoch ចុងក្រោយ (Sanctum)។",
          statRate:"អត្រាប្តូរប្រាក់",
          statRateSub:"SOL សម្រាប់ 1 $rkuSOL ដែលបានមកពី stake ÷ ការផ្គត់ផ្គង់។",
          statPrice:"តម្លៃ $rkuSOL",
          statPriceSub:"បានមកពី TVL ÷ ការផ្គត់ផ្គង់ (DefiLlama, Phantom)។",
          chartTitle:"វឌ្ឍនភាព staking",
          chartTag:"TVL · USD · ប្រចាំថ្ងៃ",
          chartIntro:"តម្លៃសរុបដែលបានចាក់សោរបស់ pool ពីមួយថ្ងៃទៅមួយថ្ងៃ ចាប់តាំងពី DefiLlama បានចាប់ផ្តើមតាមដាន Raiku Staked SOL នៅថ្ងៃទី 19 ខែកញ្ញា ឆ្នាំ 2026។",
          range30:"30 ថ្ងៃចុងក្រោយ",
          rangeAll:"គ្រប់ពេល",
          chg30Label:"ការផ្លាស់ប្តូរ 30 ថ្ងៃ",
          chg7Label:"ការផ្លាស់ប្តូរ 7 ថ្ងៃ",
          athNow:"ឥឡូវ",
          athOf:"នៃកម្រិតខ្ពស់បំផុតគ្រប់ពេល",
          athHigh:"កម្រិតខ្ពស់បំផុតគ្រប់ពេល",
          pointsTitle:"ពិន្ទុអ្នកកាន់",
          pointsTag:"Farming · ស្ថានភាព",
          pointsStatusTitle:"មិនទាន់មានកម្មវិធីពិន្ទុផ្លូវការទេ",
          pointsStatusBody:"គិតត្រឹមរូបភាពថតនេះ Raiku មិនដំណើរការកម្មវិធីពិន្ទុសាធារណៈសម្រាប់អ្នកកាន់ $rkuSOL ទេ ហើយគ្មានចំនួនពិន្ទុសរុបណាមួយត្រូវបានបោះពុម្ពជាផ្លូវការនៅកន្លែងណាមួយឡើយ។ អ្វីដែលអ្នកកាន់រកបាននៅថ្ងៃនេះគឺទិន្នផល៖ APY ខាងលើ ដែលត្រូវបានបង់តាមរយៈអត្រាប្តូរប្រាក់ដែលកើនឡើងរបស់ $rkuSOL។ ប្រសិនបើ Raiku ប្រកាសកម្មវិធីពិន្ទុ វានឹងលេចឡើងដំបូងនៅលើបណ្តាញផ្លូវការរបស់ Raiku — ចូរប្រុងប្រយ័ត្នចំពោះការអះអាងពិន្ទុមិនផ្លូវការណាមួយ។",
          trackerTitle:"កំណត់ត្រាពិន្ទុផ្ទាល់ខ្លួនរបស់អ្នក",
          trackerNote:"កំពុង farm ពិន្ទុនៅលើ platform ដែលផ្តល់រង្វាន់ដល់សកម្មភាព $rkuSOL? រក្សាការរាប់បន្តនៅទីនេះ។ ធាតុរស់នៅតែខណៈទំព័រនេះបើកប៉ុណ្ណោះ — គ្មានអ្វីត្រូវបានរក្សាទុក ឬផ្ញើទៅណាទេ។",
          platformLabel:"Platform",
          pointsLabel:"ពិន្ទុ",
          noteLabel:"កំណត់ចំណាំ (ស្រេចចិត្ត)",
          addBtn:"បន្ថែមធាតុ",
          optOther:"ផ្សេងទៀត",
          emptyLog:"មិនទាន់មានធាតុទេ។",
          totalPoints:"ពិន្ទុដែលបានកត់ត្រាសរុប",
          deleteLabel:"លុប",
          aboutTitle:"ទិន្នផលមកពីណា",
          aboutTag:"$rkuSOL · ប្រាក់ចំណូល",
          aboutIntro:"Token staking រាវធម្មតារកបានពីរង្វាន់អតិផរណា និងយ៉ាងច្រើន MEV។ $rkuSOL បន្ថែមប្រភពទីបី៖ ប្រាក់ចំណូលពីការដេញថ្លៃសម្របសម្រួល blockspace របស់ Raiku។",
          earn1T:"រង្វាន់ staking",
          earn1B:"SOL ដែលបាន stake ជាមួយ validator របស់ Raiku រកបានរង្វាន់អតិផរណានៃបណ្តាញ Solana។ Validator យកកម្រៃ 0% និងកម្រៃ MEV 0% ដូច្នេះរង្វាន់ទៅ staker ទាំងស្រុង។",
          earn2T:"MEV",
          earn2B:"តម្លៃអតិបរមាដែលអាចទាញយកបានដែល validator ចាប់បានក្នុងពេលផលិត block ត្រូវបានចែករំលែកជាមួយ pool ដោយបង្កើនអត្រាប្តូរប្រាក់របស់ $rkuSOL តាមពេលវេលា។",
          earn3T:"ប្រាក់ចំណូលការដេញថ្លៃ",
          earn3B:"Raiku លក់ blockspace ដែលបានធានាតាមរយៈការដេញថ្លៃ Ahead-of-Time (AOT) និង Just-in-Time (JIT) ទៅក្រុមហ៊ុនពាណិជ្ជកម្មដែលត្រូវការការបញ្ចូលដែលប្រាកដ។ ប្រាក់ចំណូលសម្របសម្រួលនោះត្រឡប់ទៅអ្នកកាន់ $rkuSOL — ជាលើកដំបូងសម្រាប់ LST នៅ Solana។",
          howTitle:"Stake ក្នុងបីជំហាន",
          howTag:"stake.raiku.com",
          step1:"បើក stake.raiku.com ហើយភ្ជាប់កាបូប Solana ដូចជា Phantom ឬ Solflare។",
          step2:"បញ្ចូលចំនួន SOL ហើយបញ្ជាក់។ ជាថ្នូរអ្នកទទួលបាន $rkuSOL តាមអត្រាប្តូរប្រាក់ប្រចាំថ្ងៃ។",
          step3:"កាន់ $rkuSOL ដើម្បីរកចំណូល ប្រើវានៅទូទាំង Solana DeFi ឬប្តូរត្រឡប់ទៅ SOL នៅពេលណាមួយពីទំព័រដដែល។",
          stakeBtn:"Stake នៅ stake.raiku.com",
          sourcesTitle:"ប្រភព",
          srcLlama:"TVL ថ្ងៃនេះ និងប្រវត្តិ TVL ប្រចាំថ្ងៃពេញលេញ រួមទាំងកម្រិតខ្ពស់បំផុតគ្រប់ពេល។",
          srcPhantom:"ចំនួនអ្នកកាន់ និងការផ្គត់ផ្គង់កំពុងចរាចរនៃ mint $rkuSOL។",
          srcSanctum:"APY ដែលបានសម្រេចសម្រាប់ $rkuSOL ក្នុង 10 epoch ចុងក្រោយ។",
          srcRaiku:"ទំព័រ staking ផ្លូវការរបស់ Raiku — SOL សរុបដែលបាន stake និងអត្រាប្តូរប្រាក់ផ្ទាល់។",
          srcCompass:"ប្រវត្តិ validator៖ កម្រៃ ពេលវេលាដំណើរការ និងដំណើរការ។",
          srcBrandName:"ម៉ាក",
          srcBrand:"ពណ៌ និងអក្សរនៃទំព័រនេះធ្វើតាមកញ្ចប់ម៉ាកផ្លូវការរបស់ Raiku៖ Paper, Ink និង Geist។",
          footerLeft:"ផ្ទាំងគ្រប់គ្រងសហគមន៍ឯករាជ្យ។ មិនពាក់ព័ន្ធនឹង Raiku ទេ។",
          chartAria:"គំនូសតាងបន្ទាត់នៃតម្លៃសរុបដែលបានចាក់សោរបស់ $rkuSOL ជាដុល្លារអាមេរិក",
          statScore:"ពិន្ទុសរុបរបស់អ្នកកាន់",
          statScoreSub:"ថ្ងៃសមតុល្យរបស់អ្នកកាន់ទាំងអស់រួមគ្នា (1 $rkuSOL = 1 ពិន្ទុក្នុងមួយថ្ងៃ) ពីប្រវត្តិការផ្គត់ផ្គង់ on-chain។ កើនឡើងផ្ទាល់។",
          liveBadge:"ផ្ទាល់",
        },
        ne: {
          snapBadge:"स्न्यापसट · 25 नोभे 2026",
          footerSnap:"स्न्यापसट · 25 नोभे 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · स्टेकिङ लेजर",
          langLabel:"भाषा",
          kicker:"Raiku · Solana मा लिक्विड स्टेकिङ",
          heroTitle:"Raiku सँग स्टेक गरिएको हरेक SOL, सबैको अगाडि।",
          heroSub:"$rkuSOL Raiku को लिक्विड स्टेकिङ टोकन हो। यो सार्वजनिक पृष्ठले यसको पछाडि कति SOL स्टेक गरिएको छ, पूल कति मूल्यको छ, कति वालेटहरूले यसलाई राख्छन् र सुरुदेखि कुल कसरी सर्‍यो भनेर ट्र्याक गर्छ — सबै सार्वजनिक, प्रमाणित गर्न सकिने स्रोतहरूबाट।",
          statStaked:"कुल स्टेक गरिएको SOL",
          heroFigSub:"Raiku को भ्यालिडेटर पूलमार्फत स्टेक गरिएको र $rkuSOL द्वारा प्रतिनिधित्व गरिएको — Solana DeFi मा लिक्विड रहँदै कमाइरहने टोकन।",
          statTvl:"कुल लक गरिएको मूल्य",
          statTvlSub:"स्टेक पूलको अमेरिकी डलर मूल्य (DefiLlama)।",
          statHolders:"कुल होल्डरहरू",
          statHoldersSub:"$rkuSOL राख्ने वालेटहरू (Phantom)।",
          statSupply:"$rkuSOL आपूर्ति",
          statSupplySub:"चलनमा रहेका टोकनहरू (Phantom)।",
          statApy:"स्टेकिङ APY",
          statApySub:"अन्तिम 10 युगहरूमा प्राप्त उपज (Sanctum)।",
          statRate:"विनिमय दर",
          statRateSub:"1 $rkuSOL का लागि SOL, स्टेक ÷ आपूर्तिबाट।",
          statPrice:"$rkuSOL मूल्य",
          statPriceSub:"TVL ÷ आपूर्तिबाट (DefiLlama, Phantom)।",
          chartTitle:"स्टेकिङ प्रगति",
          chartTag:"TVL · USD · दैनिक",
          chartIntro:"DefiLlama ले 19 सेप्टेम्बर 2026 मा Raiku Staked SOL ट्र्याक गर्न सुरु गरेदेखि, पूलको कुल लक गरिएको मूल्य, दिनदिनै।",
          range30:"अन्तिम 30 दिन",
          rangeAll:"सबै समय",
          chg30Label:"30-दिने परिवर्तन",
          chg7Label:"7-दिने परिवर्तन",
          athNow:"अहिले",
          athOf:"सर्वकालीन उच्चको",
          athHigh:"सर्वकालीन उच्च",
          pointsTitle:"होल्डर पोइन्टहरू",
          pointsTag:"फार्मिङ · स्थिति",
          pointsStatusTitle:"अझै आधिकारिक पोइन्ट कार्यक्रम छैन",
          pointsStatusBody:"यो स्न्यापसटसम्म, Raiku ले $rkuSOL होल्डरहरूका लागि कुनै सार्वजनिक पोइन्ट कार्यक्रम चलाउँदैन, र कुनै पोइन्ट कुल आधिकारिक रूपमा कतै प्रकाशित हुँदैन। होल्डरहरूले आज कमाउने भनेको उपज हो: माथिको APY, जुन बढ्दो $rkuSOL विनिमय दरमार्फत भुक्तान गरिन्छ। यदि Raiku ले पोइन्ट कार्यक्रम घोषणा गर्छ भने, यो पहिले Raiku का आधिकारिक च्यानलहरूमा देखिनेछ — कुनै पनि अनाधिकारिक पोइन्ट दावीलाई सावधानीपूर्वक हेर्नुहोस्।",
          trackerTitle:"तपाईंको आफ्नै पोइन्ट लग",
          trackerNote:"$rkuSOL गतिविधिलाई पुरस्कृत गर्ने प्लेटफर्महरूमा पोइन्ट फार्म गर्दै हुनुहुन्छ? यहाँ चलिरहेको गणना राख्नुहोस्। प्रविष्टिहरू यो पृष्ठ खुला रहुन्जेल मात्र रहन्छन् — केही पनि भण्डारण हुँदैन वा कतै पठाइँदैन।",
          platformLabel:"प्लेटफर्म",
          pointsLabel:"पोइन्टहरू",
          noteLabel:"टिप्पणी (वैकल्पिक)",
          addBtn:"प्रविष्टि थप्नुहोस्",
          optOther:"अन्य",
          emptyLog:"अझै प्रविष्टिहरू छैनन्।",
          totalPoints:"कुल लग गरिएका पोइन्टहरू",
          deleteLabel:"मेट्नुहोस्",
          aboutTitle:"उपज कहाँबाट आउँछ",
          aboutTag:"$rkuSOL · आम्दानी",
          aboutIntro:"परम्परागत लिक्विड स्टेकिङ टोकनले मुद्रास्फीति पुरस्कारहरूबाट र बढीमा MEV बाट कमाउँछ। $rkuSOL ले त्यसमा तेस्रो स्रोत थप्छ: Raiku को ब्लकस्पेस समन्वय लिलामी आम्दानी।",
          earn1T:"स्टेकिङ पुरस्कारहरू",
          earn1B:"Raiku को भ्यालिडेटरसँग स्टेक गरिएको SOL ले Solana नेटवर्कका मुद्रास्फीति पुरस्कारहरू कमाउँछ। भ्यालिडेटरले 0% कमिसन र 0% MEV कमिसन लिन्छ, त्यसैले पुरस्कारहरू पूर्ण रूपमा स्टेकरहरूलाई जान्छन्।",
          earn2T:"MEV",
          earn2B:"ब्लकहरू उत्पादन गर्दा भ्यालिडेटरले समात्ने अधिकतम निकाल्न सकिने मूल्य पूलसँग बाँडिन्छ, जसले समयसँगै $rkuSOL विनिमय दर बढाउँछ।",
          earn3T:"लिलामी आम्दानी",
          earn3B:"Raiku ले ग्यारेन्टी गरिएको ब्लकस्पेस Ahead-of-Time (AOT) र Just-in-Time (JIT) लिलामीहरूमार्फत निश्चित समावेश चाहिने ट्रेडिङ कम्पनीहरूलाई बेच्छ। त्यो समन्वय आम्दानी $rkuSOL होल्डरहरूलाई फिर्ता जान्छ — Solana LST का लागि पहिलो पटक।",
          howTitle:"तीन चरणमा स्टेक गर्नुहोस्",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com खोल्नुहोस् र Phantom वा Solflare जस्तो Solana वालेट जडान गर्नुहोस्।",
          step2:"स्टेक गर्न SOL रकम हाल्नुहोस् र पुष्टि गर्नुहोस्। बदलामा तपाईंले दिनको विनिमय दरमा $rkuSOL पाउनुहुन्छ।",
          step3:"कमाउन $rkuSOL राख्नुहोस्, Solana DeFi मा प्रयोग गर्नुहोस्, वा त्यही पृष्ठबाट जुनसुकै बेला SOL मा फिर्ता बदल्नुहोस्।",
          stakeBtn:"stake.raiku.com मा स्टेक गर्नुहोस्",
          sourcesTitle:"स्रोतहरू",
          srcLlama:"आजको TVL र सर्वकालीन उच्च सहित पूर्ण दैनिक TVL इतिहास।",
          srcPhantom:"$rkuSOL मिन्टको होल्डर संख्या र चलनमा रहेको आपूर्ति।",
          srcSanctum:"अन्तिम 10 युगहरूमा $rkuSOL का लागि प्राप्त APY।",
          srcRaiku:"Raiku को आधिकारिक स्टेकिङ पृष्ठ — कुल स्टेक गरिएको SOL र लाइभ विनिमय दर।",
          srcCompass:"भ्यालिडेटर प्रोफाइल: कमिसन, अपटाइम र प्रदर्शन।",
          srcBrandName:"ब्रान्ड",
          srcBrand:"यस पृष्ठका रङहरू र टाइप Raiku को आधिकारिक ब्रान्ड किटलाई पछ्याउँछन्: Paper, Ink र Geist।",
          footerLeft:"एउटा स्वतन्त्र समुदाय ड्यासबोर्ड। Raiku सँग सम्बद्ध छैन।",
          chartAria:"अमेरिकी डलरमा $rkuSOL कुल लक गरिएको मूल्यको रेखा चार्ट",
          statScore:"होल्डरहरूको कुल स्कोर",
          statScoreSub:"सबै होल्डरहरूको ब्यालेन्स-दिनहरू सँगै (1 $rkuSOL = दिनमा 1 पोइन्ट), अन-चेन आपूर्ति इतिहासबाट। लाइभ बढ्छ।",
          liveBadge:"लाइभ",
        },
        si: {
          snapBadge:"ස්නැප්ෂොට් · 2026 නොවැ 25",
          footerSnap:"ස්නැප්ෂොට් · 2026 නොවැ 25 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ස්ටේකින් ලෙජරය",
          langLabel:"භාෂාව",
          kicker:"Raiku · Solana හි ද්‍රව ස්ටේකින්",
          heroTitle:"Raiku සමඟ ස්ටේක් කළ සෑම SOL එකක්ම, සියල්ලන් ඉදිරියේ.",
          heroSub:"$rkuSOL යනු Raiku හි ද්‍රව ස්ටේකින් ටෝකනයයි. මෙම පොදු පිටුව එය පිටුපස කොපමණ SOL ස්ටේක් කර ඇත්ද, pool එක කොපමණ වටීද, පසුම්බි කීයක් එය දරා සිටීද, දියත් කිරීමේ සිට එකතුව කෙසේ චලනය වීද යන්න නිරීක්ෂණය කරයි — සියල්ල පොදු, තහවුරු කළ හැකි මූලාශ්‍රවලිනි.",
          statStaked:"මුළු ස්ටේක් කළ SOL",
          heroFigSub:"Raiku හි වලංගුකාරක pool එක හරහා ස්ටේක් කර $rkuSOL මගින් නිරූපණය කෙරේ — Solana DeFi පුරා ද්‍රවව පවතිමින් දිගටම උපයන ටෝකනයකි.",
          statTvl:"මුළු අගුළු දැමූ අගය",
          statTvlSub:"ස්ටේක් pool එකේ ඇමරිකානු ඩොලර් අගය (DefiLlama).",
          statHolders:"මුළු දරන්නන්",
          statHoldersSub:"$rkuSOL දරන පසුම්බි (Phantom).",
          statSupply:"$rkuSOL සැපයුම",
          statSupplySub:"සංසරණයේ ඇති ටෝකන (Phantom).",
          statApy:"ස්ටේකින් APY",
          statApySub:"අවසාන යුග 10 තුළ ලැබූ අස්වැන්න (Sanctum).",
          statRate:"විනිමය අනුපාතය",
          statRateSub:"1 $rkuSOL සඳහා SOL, ස්ටේක් ÷ සැපයුමෙන්.",
          statPrice:"$rkuSOL මිල",
          statPriceSub:"TVL ÷ සැපයුමෙන් (DefiLlama, Phantom).",
          chartTitle:"ස්ටේකින් ප්‍රගතිය",
          chartTag:"TVL · USD · දෛනික",
          chartIntro:"DefiLlama 2026 සැප්තැම්බර් 19 වන දින Raiku Staked SOL නිරීක්ෂණය ආරම්භ කළ දා සිට, pool එකේ මුළු අගුළු දැමූ අගය, දිනෙන් දින.",
          range30:"අවසාන දින 30",
          rangeAll:"සියලු කාලය",
          chg30Label:"දින 30 වෙනස",
          chg7Label:"දින 7 වෙනස",
          athNow:"දැන්",
          athOf:"සියලු කාල උච්චතමයෙන්",
          athHigh:"සියලු කාල උච්චතමය",
          pointsTitle:"දරන්නන්ගේ ලකුණු",
          pointsTag:"ෆාමින් · තත්ත්වය",
          pointsStatusTitle:"තවම නිල ලකුණු වැඩසටහනක් නැත",
          pointsStatusBody:"මෙම ස්නැප්ෂොට් එක වන විට, Raiku $rkuSOL දරන්නන් සඳහා පොදු ලකුණු වැඩසටහනක් ක්‍රියාත්මක නොකරයි, කිසිදු ලකුණු එකතුවක් නිල වශයෙන් කොතැනකවත් ප්‍රකාශයට පත් නොකෙරේ. දරන්නන් අද උපයන්නේ අස්වැන්නයි: ඉහත APY එක, ඉහළ යන $rkuSOL විනිමය අනුපාතය හරහා ගෙවනු ලැබේ. Raiku ලකුණු වැඩසටහනක් නිවේදනය කළහොත්, එය පළමුව Raiku හි නිල නාලිකාවල දිස්වනු ඇත — ඕනෑම අනියම් ලකුණු හිමිකම්පෑමක් ප්‍රවේශමෙන් සලකන්න.",
          trackerTitle:"ඔබේම ලකුණු ලොගය",
          trackerNote:"$rkuSOL ක්‍රියාකාරකම්වලට ත්‍යාග දෙන වේදිකාවල ලකුණු ෆාම් කරනවාද? මෙහි ධාවන ගණනයක් තබා ගන්න. ඇතුළත් කිරීම් මෙම පිටුව විවෘතව පවතින තාක් පමණක් පවතී — කිසිවක් ගබඩා නොකෙරේ හෝ කොතැනකටවත් නොයවනු ලැබේ.",
          platformLabel:"වේදිකාව",
          pointsLabel:"ලකුණු",
          noteLabel:"සටහන (විකල්ප)",
          addBtn:"ඇතුළත් කිරීමක් එක් කරන්න",
          optOther:"අනෙකුත්",
          emptyLog:"තවම ඇතුළත් කිරීම් නැත.",
          totalPoints:"මුළු ලොග් කළ ලකුණු",
          deleteLabel:"මකන්න",
          aboutTitle:"අස්වැන්න එන්නේ කොහෙන්ද",
          aboutTag:"$rkuSOL · ඉපැයීම්",
          aboutIntro:"සාම්ප්‍රදායික ද්‍රව ස්ටේකින් ටෝකනයක් උද්ධමන ත්‍යාගවලින් සහ උපරිම වශයෙන් MEV වලින් උපයයි. $rkuSOL ඊට තුන්වන මූලාශ්‍රයක් එක් කරයි: Raiku හි බ්ලොක් අවකාශ සම්බන්ධීකරණ වෙන්දේසි ආදායම.",
          earn1T:"ස්ටේකින් ත්‍යාග",
          earn1B:"Raiku හි වලංගුකාරකය සමඟ ස්ටේක් කළ SOL, Solana ජාලයේ උද්ධමන ත්‍යාග උපයයි. වලංගුකාරකය 0% කොමිස් සහ 0% MEV කොමිස් ගන්නා බැවින් ත්‍යාග සම්පූර්ණයෙන්ම ස්ටේකර්වරුන්ට යයි.",
          earn2T:"MEV",
          earn2B:"බ්ලොක් නිෂ්පාදනය කරන අතරතුර වලංගුකාරකය අල්ලා ගන්නා උපරිම නිස්සාරණය කළ හැකි අගය pool එක සමඟ බෙදා ගන්නා අතර, කාලයත් සමඟ $rkuSOL විනිමය අනුපාතය ඉහළ නංවයි.",
          earn3T:"වෙන්දේසි ආදායම",
          earn3B:"Raiku සහතික කළ බ්ලොක් අවකාශය Ahead-of-Time (AOT) සහ Just-in-Time (JIT) වෙන්දේසි හරහා නිශ්චිත ඇතුළත් කිරීමක් අවශ්‍ය වෙළඳ සමාගම්වලට විකුණයි. එම සම්බන්ධීකරණ ආදායම $rkuSOL දරන්නන්ට ආපසු යයි — Solana LST එකකට පළමු වරට.",
          howTitle:"පියවර තුනකින් ස්ටේක් කරන්න",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com විවෘත කර Phantom හෝ Solflare වැනි Solana පසුම්බියක් සම්බන්ධ කරන්න.",
          step2:"ස්ටේක් කිරීමට SOL මුදලක් ඇතුළත් කර තහවුරු කරන්න. ඒ වෙනුවට ඔබට දවසේ විනිමය අනුපාතයෙන් $rkuSOL ලැබේ.",
          step3:"උපයීමට $rkuSOL තබා ගන්න, Solana DeFi හි භාවිතා කරන්න, හෝ එම පිටුවෙන්ම ඕනෑම වේලාවක SOL වෙත ආපසු හරවන්න.",
          stakeBtn:"stake.raiku.com හි ස්ටේක් කරන්න",
          sourcesTitle:"මූලාශ්‍ර",
          srcLlama:"අද TVL එක සහ සියලු කාල උච්චතමය ඇතුළුව සම්පූර්ණ දෛනික TVL ඉතිහාසය.",
          srcPhantom:"$rkuSOL මින්ට් එකේ දරන්නන් සංඛ්‍යාව සහ සංසරණ සැපයුම.",
          srcSanctum:"අවසාන යුග 10 තුළ $rkuSOL සඳහා ලැබූ APY.",
          srcRaiku:"Raiku හි නිල ස්ටේකින් පිටුව — මුළු ස්ටේක් කළ SOL සහ සජීවී විනිමය අනුපාතය.",
          srcCompass:"වලංගුකාරක පැතිකඩ: කොමිස්, ක්‍රියාත්මක කාලය සහ කාර්ය සාධනය.",
          srcBrandName:"වෙළඳ නාමය",
          srcBrand:"මෙම පිටුවේ වර්ණ සහ අකුරු Raiku හි නිල වෙළඳ නාම කට්ටලය අනුගමනය කරයි: Paper, Ink සහ Geist.",
          footerLeft:"ස්වාධීන ප්‍රජා උපකරණ පුවරුවක්. Raiku සමඟ සම්බන්ධ නැත.",
          chartAria:"ඇමරිකානු ඩොලර්වලින් $rkuSOL මුළු අගුළු දැමූ අගයේ රේඛා ප්‍රස්ථාරය",
          statScore:"දරන්නන්ගේ මුළු ලකුණු",
          statScoreSub:"සියලු දරන්නන්ගේ ශේෂ-දින එකට (1 $rkuSOL = දිනකට ලකුණු 1), දාමයේ සැපයුම් ඉතිහාසයෙන්. සජීවීව වැඩි වේ.",
          liveBadge:"සජීවී",
        },
        kk: {
          snapBadge:"Сурет · 25 қара 2026",
          footerSnap:"СУРЕТ · 25 ҚАРА 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · СТЕЙКИНГ ТІРКЕЛІМІ",
          langLabel:"Тіл",
          kicker:"Raiku · Solana-да өтімді стейкинг",
          heroTitle:"Raiku-мен стейк жасалған әрбір SOL, бәрінің көз алдында.",
          heroSub:"$rkuSOL — Raiku-ның өтімді стейкинг токені. Бұл ашық бет оның артында қанша SOL стейк жасалғанын, пул қанша тұратынын, қанша әмиян оны ұстайтынын және іске қосылғаннан бері жиынтық қалай қозғалғанын қадағалайды — бәрі ашық, тексерілетін дереккөздерден.",
          statStaked:"Стейк жасалған SOL жиынтығы",
          heroFigSub:"Raiku валидаторлар пулы арқылы стейк жасалған және $rkuSOL арқылы көрсетілген — бүкіл Solana DeFi-де өтімді болып қала отырып табыс табуды жалғастыратын токен.",
          statTvl:"Жалпы құлыпталған құн",
          statTvlSub:"Стейкинг пулының АҚШ долларындағы құны (DefiLlama).",
          statHolders:"Ұстаушылар жиынтығы",
          statHoldersSub:"$rkuSOL ұстайтын әмияндар (Phantom).",
          statSupply:"$rkuSOL ұсынысы",
          statSupplySub:"Айналымдағы токендер (Phantom).",
          statApy:"Стейкинг APY",
          statApySub:"Соңғы 10 дәуірдегі іске асырылған кірістілік (Sanctum).",
          statRate:"Айырбас бағамы",
          statRateSub:"1 $rkuSOL үшін SOL, стейк ÷ ұсыныстан шығады.",
          statPrice:"$rkuSOL бағасы",
          statPriceSub:"TVL ÷ ұсыныстан шығады (DefiLlama, Phantom).",
          chartTitle:"Стейкинг барысы",
          chartTag:"TVL · USD · Күн сайын",
          chartIntro:"DefiLlama 2026 жылғы 19 қыркүйекте Raiku Staked SOL-ды қадағалай бастағаннан бері пулдың жалпы құлыпталған құны, күн сайын.",
          range30:"Соңғы 30 күн",
          rangeAll:"Барлық уақыт",
          chg30Label:"30 күндік өзгеріс",
          chg7Label:"7 күндік өзгеріс",
          athNow:"Қазір",
          athOf:"тарихи ең жоғарыдан",
          athHigh:"Тарихи ең жоғары",
          pointsTitle:"Ұстаушылар ұпайлары",
          pointsTag:"Фарминг · Күй",
          pointsStatusTitle:"Әзірге ресми ұпай бағдарламасы жоқ",
          pointsStatusBody:"Бұл суретке дейін Raiku $rkuSOL ұстаушыларына арналған ашық ұпай бағдарламасын жүргізбейді және ешқандай ұпай жиынтығы ресми түрде еш жерде жарияланбайды. Ұстаушылар бүгін табатыны — кірістілік: жоғарыдағы APY, $rkuSOL-дың өсіп келе жатқан айырбас бағамы арқылы төленеді. Егер Raiku ұпай бағдарламасын жарияласа, ол алдымен Raiku-ның ресми арналарында пайда болады — кез келген бейресми ұпай мәлімдемесіне сақтықпен қараңыз.",
          trackerTitle:"Өз ұпай журналыңыз",
          trackerNote:"$rkuSOL белсенділігін марапаттайтын платформаларда ұпай фармдап жүрсіз бе? Осында ағымдағы есеп жүргізіңіз. Жазбалар бұл бет ашық тұрғанда ғана өмір сүреді — ештеңе сақталмайды және еш жерге жіберілмейді.",
          platformLabel:"Платформа",
          pointsLabel:"Ұпайлар",
          noteLabel:"Ескерту (міндетті емес)",
          addBtn:"Жазба қосу",
          optOther:"Басқа",
          emptyLog:"Әзірге жазбалар жоқ.",
          totalPoints:"Жазылған ұпайлар жиынтығы",
          deleteLabel:"Жою",
          aboutTitle:"Кірістілік қайдан келеді",
          aboutTag:"$rkuSOL · Табыс",
          aboutIntro:"Кәдімгі өтімді стейкинг токені инфляциялық марапаттардан және ең көбі MEV-ден табады. $rkuSOL үшінші дереккөз қосады: Raiku-ның блок кеңістігін үйлестіру аукциондарынан түсетін табыс.",
          earn1T:"Стейкинг марапаттары",
          earn1B:"Raiku валидаторымен стейк жасалған SOL Solana желісінің инфляциялық марапаттарын табады. Валидатор 0% комиссия және 0% MEV комиссиясы алады, сондықтан марапаттар толығымен стейкерлерге барады.",
          earn2T:"MEV",
          earn2B:"Валидатор блоктар өндіру кезінде алатын ең жоғары шығарылатын құн пулмен бөлісіледі, уақыт өте келе $rkuSOL айырбас бағамын көтереді.",
          earn3T:"Аукцион табысы",
          earn3B:"Raiku кепілдендірілген блок кеңістігін Ahead-of-Time (AOT) және Just-in-Time (JIT) аукциондары арқылы нақты қосуды қажет ететін сауда фирмаларына сатады. Сол үйлестіру табысы $rkuSOL ұстаушыларына қайтады — Solana LST үшін алғаш рет.",
          howTitle:"Үш қадаммен стейк жасаңыз",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com ашыңыз да Phantom немесе Solflare сияқты Solana әмиянын қосыңыз.",
          step2:"SOL сомасын енгізіп растаңыз. Оның орнына күндік айырбас бағамымен $rkuSOL аласыз.",
          step3:"Табыс табу үшін $rkuSOL ұстаңыз, оны бүкіл Solana DeFi-де пайдаланыңыз немесе сол беттен кез келген уақытта SOL-ға қайта айырбастаңыз.",
          stakeBtn:"stake.raiku.com-да стейк жасаңыз",
          sourcesTitle:"Дереккөздер",
          srcLlama:"Бүгінгі TVL және тарихи ең жоғарыны қоса алғанда толық күнделікті TVL тарихы.",
          srcPhantom:"$rkuSOL минтінің ұстаушылар саны және айналымдағы ұсынысы.",
          srcSanctum:"Соңғы 10 дәуірдегі $rkuSOL үшін іске асырылған APY.",
          srcRaiku:"Raiku-ның ресми стейкинг беті — стейк жасалған SOL жиынтығы және тікелей айырбас бағамы.",
          srcCompass:"Валидатор профилі: комиссия, жұмыс уақыты және өнімділік.",
          srcBrandName:"Бренд",
          srcBrand:"Бұл беттің түстері мен типографиясы Raiku-ның ресми бренд жиынтығын ұстанады: Paper, Ink және Geist.",
          footerLeft:"Тәуелсіз қауымдастық тақтасы. Raiku-мен байланысты емес.",
          chartAria:"$rkuSOL жалпы құлыпталған құнының АҚШ долларындағы сызықтық диаграммасы",
          statScore:"Ұстаушылардың жалпы ұпайы",
          statScoreSub:"Барлық ұстаушылардың теңгерім-күндері бірге (1 $rkuSOL = күніне 1 ұпай), тізбектегі ұсыныс тарихынан. Тікелей өседі.",
          liveBadge:"Тікелей",
        },
        uz: {
          snapBadge:"Surat · 25-noy 2026",
          footerSnap:"SURAT · 25-NOY 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKING REYESTRI",
          langLabel:"Til",
          kicker:"Raiku · Solana'da likvid staking",
          heroTitle:"Raiku bilan staking qilingan har bir SOL, barchaning ko'z oldida.",
          heroSub:"$rkuSOL — Raiku'ning likvid staking tokeni. Ushbu ochiq sahifa uning ortida qancha SOL staking qilinganini, pul qancha turishini, qancha hamyon uni ushlab turishini va ishga tushirilgandan beri jami qanday harakatlanganini kuzatib boradi — barchasi ochiq, tekshiriladigan manbalardan.",
          statStaked:"Jami staking qilingan SOL",
          heroFigSub:"Raiku validatorlar puli orqali staking qilingan va $rkuSOL bilan ifodalangan — butun Solana DeFi'da likvid bo'lib qolib daromad topishda davom etadigan token.",
          statTvl:"Jami qulflangan qiymat",
          statTvlSub:"Staking pulining AQSh dollaridagi qiymati (DefiLlama).",
          statHolders:"Jami ushlab turuvchilar",
          statHoldersSub:"$rkuSOL ushlab turadigan hamyonlar (Phantom).",
          statSupply:"$rkuSOL taklifi",
          statSupplySub:"Muomaladagi tokenlar (Phantom).",
          statApy:"Staking APY",
          statApySub:"So'nggi 10 davrdagi amalga oshirilgan daromadlilik (Sanctum).",
          statRate:"Ayirboshlash kursi",
          statRateSub:"1 $rkuSOL uchun SOL, stake ÷ taklifdan kelib chiqadi.",
          statPrice:"$rkuSOL narxi",
          statPriceSub:"TVL ÷ taklifdan kelib chiqadi (DefiLlama, Phantom).",
          chartTitle:"Staking jarayoni",
          chartTag:"TVL · USD · Kunlik",
          chartIntro:"DefiLlama 2026-yil 19-sentabrda Raiku Staked SOL'ni kuzatishni boshlaganidan beri pulning jami qulflangan qiymati, kundan kunga.",
          range30:"So'nggi 30 kun",
          rangeAll:"Barcha vaqt",
          chg30Label:"30 kunlik o'zgarish",
          chg7Label:"7 kunlik o'zgarish",
          athNow:"Hozir",
          athOf:"tarixiy eng yuqoridan",
          athHigh:"Tarixiy eng yuqori",
          pointsTitle:"Ushlab turuvchilar ballari",
          pointsTag:"Farming · Holat",
          pointsStatusTitle:"Hali rasmiy ball dasturi yo'q",
          pointsStatusBody:"Ushbu suratgacha Raiku $rkuSOL ushlab turuvchilari uchun ochiq ball dasturini yuritmaydi va hech qanday ball jami rasmiy ravishda hech qayerda e'lon qilinmaydi. Ushlab turuvchilar bugun topadigan narsa — daromadlilik: yuqoridagi APY, $rkuSOL'ning o'sib borayotgan ayirboshlash kursi orqali to'lanadi. Agar Raiku ball dasturini e'lon qilsa, u avval Raiku'ning rasmiy kanallarida paydo bo'ladi — har qanday norasmiy ball da'vosiga ehtiyotkorlik bilan qarang.",
          trackerTitle:"O'z ball jurnalingiz",
          trackerNote:"$rkuSOL faolligini mukofotlaydigan platformalarda ball farm qilyapsizmi? Bu yerda joriy hisob yuritib boring. Yozuvlar ushbu sahifa ochiq turgandagina yashaydi — hech narsa saqlanmaydi va hech qayerga yuborilmaydi.",
          platformLabel:"Platforma",
          pointsLabel:"Ballar",
          noteLabel:"Izoh (ixtiyoriy)",
          addBtn:"Yozuv qo'shish",
          optOther:"Boshqa",
          emptyLog:"Hali yozuvlar yo'q.",
          totalPoints:"Jami yozilgan ballar",
          deleteLabel:"O'chirish",
          aboutTitle:"Daromadlilik qayerdan keladi",
          aboutTag:"$rkuSOL · Daromad",
          aboutIntro:"Oddiy likvid staking tokeni inflyatsiya mukofotlaridan va eng ko'pi bilan MEV'dan topadi. $rkuSOL uchinchi manba qo'shadi: Raiku'ning blok maydonini muvofiqlashtirish auksionlaridan tushadigan daromad.",
          earn1T:"Staking mukofotlari",
          earn1B:"Raiku validatori bilan staking qilingan SOL Solana tarmog'ining inflyatsiya mukofotlarini topadi. Validator 0% komissiya va 0% MEV komissiyasi oladi, shuning uchun mukofotlar to'liq stakerlarga boradi.",
          earn2T:"MEV",
          earn2B:"Validator bloklar ishlab chiqarishda oladigan maksimal chiqariladigan qiymat pul bilan bo'lishiladi, vaqt o'tishi bilan $rkuSOL ayirboshlash kursini ko'taradi.",
          earn3T:"Auksion daromadi",
          earn3B:"Raiku kafolatlangan blok maydonini Ahead-of-Time (AOT) va Just-in-Time (JIT) auksionlari orqali aniq kiritishni talab qiladigan savdo firmalariga sotadi. O'sha muvofiqlashtirish daromadi $rkuSOL ushlab turuvchilariga qaytadi — Solana LST uchun birinchi marta.",
          howTitle:"Uch qadamda staking qiling",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com'ni oching va Phantom yoki Solflare kabi Solana hamyonini ulang.",
          step2:"SOL miqdorini kiriting va tasdiqlang. Evaziga kunlik ayirboshlash kursi bilan $rkuSOL olasiz.",
          step3:"Daromad topish uchun $rkuSOL'ni ushlab turing, uni butun Solana DeFi'da ishlating yoki o'sha sahifadan istalgan vaqtda SOL'ga qayta ayirboshlang.",
          stakeBtn:"stake.raiku.com'da staking qiling",
          sourcesTitle:"Manbalar",
          srcLlama:"Bugungi TVL va tarixiy eng yuqorini o'z ichiga olgan to'liq kunlik TVL tarixi.",
          srcPhantom:"$rkuSOL mintining ushlab turuvchilar soni va muomaladagi taklifi.",
          srcSanctum:"So'nggi 10 davrdagi $rkuSOL uchun amalga oshirilgan APY.",
          srcRaiku:"Raiku'ning rasmiy staking sahifasi — jami staking qilingan SOL va jonli ayirboshlash kursi.",
          srcCompass:"Validator profili: komissiya, ish vaqti va unumdorlik.",
          srcBrandName:"Brend",
          srcBrand:"Ushbu sahifaning ranglari va tipografiyasi Raiku'ning rasmiy brend to'plamiga amal qiladi: Paper, Ink va Geist.",
          footerLeft:"Mustaqil hamjamiyat paneli. Raiku bilan bog'liq emas.",
          chartAria:"$rkuSOL jami qulflangan qiymatining AQSh dollaridagi chiziqli diagrammasi",
          statScore:"Ushlab turuvchilarning jami balli",
          statScoreSub:"Barcha ushlab turuvchilarning balans-kunlari birgalikda (1 $rkuSOL = kuniga 1 ball), zanjirdagi taklif tarixidan. Jonli o'sadi.",
          liveBadge:"Jonli",
        },
        az: {
          snapBadge:"Şəkil · 25 noy 2026",
          footerSnap:"ŞƏKİL · 25 NOY 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · STAKING REYESTRİ",
          langLabel:"Dil",
          kicker:"Raiku · Solana-da likvid staking",
          heroTitle:"Raiku ilə staking edilmiş hər SOL, hamının gözü qarşısında.",
          heroSub:"$rkuSOL Raiku-nun likvid staking tokenidir. Bu açıq səhifə onun arxasında nə qədər SOL staking edildiyini, pulun nə qədər dəyərində olduğunu, neçə pul kisəsinin onu tutduğunu və işə salındıqdan bəri cəmin necə hərəkət etdiyini izləyir — hamısı açıq, yoxlanıla bilən mənbələrdən.",
          statStaked:"Cəmi staking edilmiş SOL",
          heroFigSub:"Raiku validatorlar pulu vasitəsilə staking edilmiş və $rkuSOL ilə təmsil olunan — bütün Solana DeFi-də likvid qalarak qazanmağa davam edən token.",
          statTvl:"Cəmi kilidlənmiş dəyər",
          statTvlSub:"Staking pulunun ABŞ dolları ilə dəyəri (DefiLlama).",
          statHolders:"Cəmi sahiblər",
          statHoldersSub:"$rkuSOL tutan pul kisələri (Phantom).",
          statSupply:"$rkuSOL təklifi",
          statSupplySub:"Dövriyyədəki tokenlər (Phantom).",
          statApy:"Staking APY",
          statApySub:"Son 10 dövrdə reallaşmış gəlirlilik (Sanctum).",
          statRate:"Mübadilə məzənnəsi",
          statRateSub:"1 $rkuSOL üçün SOL, stake ÷ təklifdən çıxır.",
          statPrice:"$rkuSOL qiyməti",
          statPriceSub:"TVL ÷ təklifdən çıxır (DefiLlama, Phantom).",
          chartTitle:"Staking gedişatı",
          chartTag:"TVL · USD · Gündəlik",
          chartIntro:"DefiLlama 2026-cı il 19 sentyabrda Raiku Staked SOL-u izləməyə başlayandan bəri pulun cəmi kilidlənmiş dəyəri, gündən-günə.",
          range30:"Son 30 gün",
          rangeAll:"Bütün vaxt",
          chg30Label:"30 günlük dəyişiklik",
          chg7Label:"7 günlük dəyişiklik",
          athNow:"İndi",
          athOf:"tarixi ən yüksəkdən",
          athHigh:"Tarixi ən yüksək",
          pointsTitle:"Sahiblərin xalları",
          pointsTag:"Farming · Vəziyyət",
          pointsStatusTitle:"Hələ rəsmi xal proqramı yoxdur",
          pointsStatusBody:"Bu şəkilə qədər Raiku $rkuSOL sahibləri üçün açıq xal proqramı aparmır və heç bir xal cəmi rəsmi olaraq heç yerdə dərc olunmur. Sahiblərin bu gün qazandığı gəlirlilikdir: yuxarıdakı APY, $rkuSOL-un artan mübadilə məzənnəsi vasitəsilə ödənilir. Əgər Raiku xal proqramı elan edərsə, o, əvvəlcə Raiku-nun rəsmi kanallarında görünəcək — hər hansı qeyri-rəsmi xal iddiasına ehtiyatla yanaşın.",
          trackerTitle:"Öz xal jurnalınız",
          trackerNote:"$rkuSOL fəaliyyətini mükafatlandıran platformalarda xal farm edirsiniz? Burada cari hesab aparın. Qeydlər yalnız bu səhifə açıq qaldıqda yaşayır — heç nə saxlanılmır və heç yerə göndərilmir.",
          platformLabel:"Platforma",
          pointsLabel:"Xallar",
          noteLabel:"Qeyd (istəyə bağlı)",
          addBtn:"Qeyd əlavə et",
          optOther:"Digər",
          emptyLog:"Hələ qeyd yoxdur.",
          totalPoints:"Cəmi yazılmış xallar",
          deleteLabel:"Sil",
          aboutTitle:"Gəlirlilik haradan gəlir",
          aboutTag:"$rkuSOL · Qazanc",
          aboutIntro:"Adi likvid staking tokeni inflyasiya mükafatlarından və ən çoxu MEV-dən qazanır. $rkuSOL üçüncü mənbə əlavə edir: Raiku-nun blok sahəsini əlaqələndirmə auksionlarından gələn gəlir.",
          earn1T:"Staking mükafatları",
          earn1B:"Raiku validatoru ilə staking edilmiş SOL Solana şəbəkəsinin inflyasiya mükafatlarını qazanır. Validator 0% komissiya və 0% MEV komissiyası alır, ona görə mükafatlar tamamilə stakerlərə gedir.",
          earn2T:"MEV",
          earn2B:"Validatorun bloklar istehsal edərkən tutduğu maksimum çıxarıla bilən dəyər pulla bölüşülür, zamanla $rkuSOL mübadilə məzənnəsini yüksəldir.",
          earn3T:"Auksion gəliri",
          earn3B:"Raiku zəmanətli blok sahəsini Ahead-of-Time (AOT) və Just-in-Time (JIT) auksionları vasitəsilə dəqiq daxil edilmə tələb edən ticarət firmalarına satır. Həmin əlaqələndirmə gəliri $rkuSOL sahiblərinə qayıdır — Solana LST üçün ilk dəfə.",
          howTitle:"Üç addımda staking edin",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com-u açın və Phantom və ya Solflare kimi Solana pul kisəsi qoşun.",
          step2:"SOL məbləğini daxil edin və təsdiqləyin. Əvəzində gündəlik mübadilə məzənnəsi ilə $rkuSOL alırsınız.",
          step3:"Qazanmaq üçün $rkuSOL-u tutun, onu bütün Solana DeFi-də istifadə edin və ya eyni səhifədən istənilən vaxt SOL-a geri dəyişin.",
          stakeBtn:"stake.raiku.com-da staking edin",
          sourcesTitle:"Mənbələr",
          srcLlama:"Bugünkü TVL və tarixi ən yüksəyi əhatə edən tam gündəlik TVL tarixi.",
          srcPhantom:"$rkuSOL mintinin sahiblər sayı və dövriyyədəki təklifi.",
          srcSanctum:"Son 10 dövrdə $rkuSOL üçün reallaşmış APY.",
          srcRaiku:"Raiku-nun rəsmi staking səhifəsi — cəmi staking edilmiş SOL və canlı mübadilə məzənnəsi.",
          srcCompass:"Validator profili: komissiya, iş vaxtı və performans.",
          srcBrandName:"Brend",
          srcBrand:"Bu səhifənin rəngləri və tipoqrafiyası Raiku-nun rəsmi brend dəstinə əməl edir: Paper, Ink və Geist.",
          footerLeft:"Müstəqil icma paneli. Raiku ilə əlaqəli deyil.",
          chartAria:"$rkuSOL cəmi kilidlənmiş dəyərinin ABŞ dolları ilə xətt qrafiki",
          statScore:"Sahiblərin cəmi xalı",
          statScoreSub:"Bütün sahiblərin balans-günləri birlikdə (1 $rkuSOL = gündə 1 xal), zəncirdəki təklif tarixindən. Canlı böyüyür.",
          liveBadge:"Canlı",
        },
        ka: {
          snapBadge:"სნეპშოტი · 25 ნოე 2026",
          footerSnap:"სნეპშოტი · 25 ნოე 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · სტეიკინგის რეესტრი",
          langLabel:"ენა",
          kicker:"Raiku · ლიკვიდური სტეიკინგი Solana-ზე",
          heroTitle:"Raiku-თან სტეიკირებული ყველა SOL, ყველას თვალწინ.",
          heroSub:"$rkuSOL არის Raiku-ის ლიკვიდური სტეიკინგის ტოკენი. ეს საჯარო გვერდი აკვირდება, რამდენი SOL არის მის უკან სტეიკირებული, რამდენი ღირს პული, რამდენი საფულე ინახავს მას და როგორ მოძრაობდა ჯამი გაშვებიდან — ყველაფერი საჯარო, შემოწმებადი წყაროებიდან.",
          statStaked:"ჯამში სტეიკირებული SOL",
          heroFigSub:"სტეიკირებულია Raiku-ის ვალიდატორთა პულის მეშვეობით და წარმოდგენილია $rkuSOL-ით — ტოკენით, რომელიც აგრძელებს გამომუშავებას და რჩება ლიკვიდური მთელ Solana DeFi-ში.",
          statTvl:"საერთო დაბლოკილი ღირებულება",
          statTvlSub:"სტეიკინგის პულის ღირებულება აშშ დოლარებში (DefiLlama).",
          statHolders:"სულ მფლობელები",
          statHoldersSub:"საფულეები, რომლებიც ინახავს $rkuSOL-ს (Phantom).",
          statSupply:"$rkuSOL-ის მიწოდება",
          statSupplySub:"ბრუნვაში მყოფი ტოკენები (Phantom).",
          statApy:"სტეიკინგის APY",
          statApySub:"ბოლო 10 ეპოქაში მიღებული შემოსავალი (Sanctum).",
          statRate:"გაცვლითი კურსი",
          statRateSub:"SOL 1 $rkuSOL-ზე, გამომდინარეობს სტეიკიდან ÷ მიწოდება.",
          statPrice:"$rkuSOL-ის ფასი",
          statPriceSub:"გამომდინარეობს TVL-დან ÷ მიწოდება (DefiLlama, Phantom).",
          chartTitle:"სტეიკინგის პროგრესი",
          chartTag:"TVL · USD · ყოველდღიურად",
          chartIntro:"პულის საერთო დაბლოკილი ღირებულება, დღიდან დღემდე, მას შემდეგ, რაც DefiLlama-მ 2026 წლის 19 სექტემბერს დაიწყო Raiku Staked SOL-ის დაკვირვება.",
          range30:"ბოლო 30 დღე",
          rangeAll:"მთელი დრო",
          chg30Label:"30-დღიანი ცვლილება",
          chg7Label:"7-დღიანი ცვლილება",
          athNow:"ახლა",
          athOf:"ყველა დროის მაქსიმუმიდან",
          athHigh:"ყველა დროის მაქსიმუმი",
          pointsTitle:"მფლობელთა ქულები",
          pointsTag:"ფარმინგი · სტატუსი",
          pointsStatusTitle:"ჯერ არ არსებობს ოფიციალური ქულათა პროგრამა",
          pointsStatusBody:"ამ სნეპშოტამდე Raiku არ მართავს საჯარო ქულათა პროგრამას $rkuSOL-ის მფლობელებისთვის და არცერთი ქულათა ჯამი ოფიციალურად არსად ქვეყნდება. ის, რასაც მფლობელები დღეს იღებენ, არის შემოსავალი: ზემოთ მოცემული APY, რომელიც იხდება $rkuSOL-ის მზარდი გაცვლითი კურსით. თუ Raiku გამოაცხადებს ქულათა პროგრამას, ის ჯერ Raiku-ის ოფიციალურ არხებზე გამოჩნდება — ნებისმიერ არაოფიციალურ ქულათა განცხადებას ფრთხილად მოეკიდეთ.",
          trackerTitle:"თქვენი საკუთარი ქულათა ჟურნალი",
          trackerNote:"ფარმავთ ქულებს იმ პლატფორმებზე, რომლებიც აჯილდოებს $rkuSOL-ის აქტივობას? აქ აწარმოეთ მიმდინარე აღრიცხვა. ჩანაწერები ცოცხლობს მხოლოდ სანამ ეს გვერდი ღიაა — არაფერი ინახება და არსად იგზავნება.",
          platformLabel:"პლატფორმა",
          pointsLabel:"ქულები",
          noteLabel:"შენიშვნა (არასავალდებულო)",
          addBtn:"ჩანაწერის დამატება",
          optOther:"სხვა",
          emptyLog:"ჯერ ჩანაწერები არ არის.",
          totalPoints:"სულ ჩაწერილი ქულები",
          deleteLabel:"წაშლა",
          aboutTitle:"საიდან მოდის შემოსავალი",
          aboutTag:"$rkuSOL · შემოსავალი",
          aboutIntro:"ჩვეულებრივი ლიკვიდური სტეიკინგის ტოკენი იღებს ინფლაციური ჯილდოებიდან და საუკეთესო შემთხვევაში MEV-დან. $rkuSOL ამატებს მესამე წყაროს: შემოსავალს Raiku-ის ბლოკ-სივრცის კოორდინაციის აუქციონებიდან.",
          earn1T:"სტეიკინგის ჯილდოები",
          earn1B:"Raiku-ის ვალიდატორთან სტეიკირებული SOL იღებს Solana ქსელის ინფლაციურ ჯილდოებს. ვალიდატორი იღებს 0% საკომისიოს და 0% MEV საკომისიოს, ამიტომ ჯილდოები მთლიანად სტეიკერებს მიდის.",
          earn2T:"MEV",
          earn2B:"მაქსიმალური ამოსაღები ღირებულება, რომელსაც ვალიდატორი იღებს ბლოკების წარმოებისას, იყოფა პულთან, რაც დროთა განმავლობაში ზრდის $rkuSOL-ის გაცვლით კურსს.",
          earn3T:"აუქციონის შემოსავალი",
          earn3B:"Raiku ყიდის გარანტირებულ ბლოკ-სივრცეს Ahead-of-Time (AOT) და Just-in-Time (JIT) აუქციონებით სავაჭრო ფირმებზე, რომლებსაც სჭირდებათ გარანტირებული ჩართვა. ეს კოორდინაციის შემოსავალი ბრუნდება $rkuSOL-ის მფლობელებთან — პირველად Solana LST-ისთვის.",
          howTitle:"სტეიკინგი სამ ნაბიჯში",
          howTag:"stake.raiku.com",
          step1:"გახსენით stake.raiku.com და დააკავშირეთ Solana საფულე, როგორიცაა Phantom ან Solflare.",
          step2:"შეიყვანეთ SOL-ის თანხა და დაადასტურეთ. სანაცვლოდ მიიღებთ $rkuSOL-ს დღის გაცვლითი კურსით.",
          step3:"შეინახეთ $rkuSOL გამოსამუშავებლად, გამოიყენეთ ის მთელ Solana DeFi-ში ან ნებისმიერ დროს იმავე გვერდიდან გადაიყვანეთ უკან SOL-ად.",
          stakeBtn:"სტეიკინგი stake.raiku.com-ზე",
          sourcesTitle:"წყაროები",
          srcLlama:"დღევანდელი TVL და სრული ყოველდღიური TVL ისტორია, ყველა დროის მაქსიმუმის ჩათვლით.",
          srcPhantom:"$rkuSOL მინტის მფლობელთა რაოდენობა და ბრუნვაში მყოფი მიწოდება.",
          srcSanctum:"$rkuSOL-ისთვის მიღებული APY ბოლო 10 ეპოქაში.",
          srcRaiku:"Raiku-ის ოფიციალური სტეიკინგის გვერდი — ჯამში სტეიკირებული SOL და ცოცხალი გაცვლითი კურსი.",
          srcCompass:"ვალიდატორის პროფილი: საკომისიო, მუშაობის დრო და წარმადობა.",
          srcBrandName:"ბრენდი",
          srcBrand:"ამ გვერდის ფერები და ტიპოგრაფია მიჰყვება Raiku-ის ოფიციალურ ბრენდ-კიტს: Paper, Ink და Geist.",
          footerLeft:"დამოუკიდებელი საზოგადოებრივი დაფა. არ არის დაკავშირებული Raiku-თან.",
          chartAria:"$rkuSOL-ის საერთო დაბლოკილი ღირებულების ხაზოვანი გრაფიკი აშშ დოლარებში",
          statScore:"მფლობელთა საერთო ქულა",
          statScoreSub:"ყველა მფლობელის ბალანს-დღეები ერთად (1 $rkuSOL = დღეში 1 ქულა), ჯაჭვში მიწოდების ისტორიიდან. იზრდება ცოცხლად.",
          liveBadge:"ცოცხალი",
        },
        hy: {
          snapBadge:"Սնապշոտ · 25 նոյ 2026",
          footerSnap:"ՍՆԱՊՇՈՏ · 25 ՆՈՅ 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · ՍԹԵՅՔԻՆԳԻ ՌԵԵՍՏՐ",
          langLabel:"Լեզու",
          kicker:"Raiku · Իրացվելի սթեյքինգ Solana-ում",
          heroTitle:"Raiku-ի հետ սթեյք արված յուրաքանչյուր SOL, բոլորի աչքի առաջ։",
          heroSub:"$rkuSOL-ը Raiku-ի իրացվելի սթեյքինգի թոքենն է։ Այս հանրային էջը հետևում է, թե որքան SOL է սթեյք արված դրա հետևում, որքան արժե պուլը, քանի դրամապանակ է այն պահում և ինչպես է շարժվել գումարը գործարկումից ի վեր — ամեն ինչ հանրային, ստուգելի աղբյուրներից։",
          statStaked:"Ընդհանուր սթեյք արված SOL",
          heroFigSub:"Սթեյք է արված Raiku-ի վալիդատորների պուլի միջոցով և ներկայացված է $rkuSOL-ով — թոքենով, որը շարունակում է վաստակել՝ մնալով իրացվելի ամբողջ Solana DeFi-ում։",
          statTvl:"Ընդհանուր արգելափակված արժեք",
          statTvlSub:"Սթեյքինգի պուլի արժեքը ԱՄՆ դոլարով (DefiLlama)։",
          statHolders:"Ընդհանուր պահողներ",
          statHoldersSub:"$rkuSOL պահող դրամապանակներ (Phantom)։",
          statSupply:"$rkuSOL-ի առաջարկ",
          statSupplySub:"Շրջանառության մեջ գտնվող թոքեններ (Phantom)։",
          statApy:"Սթեյքինգի APY",
          statApySub:"Իրականացված եկամտաբերություն վերջին 10 դարաշրջաններում (Sanctum)։",
          statRate:"Փոխարժեք",
          statRateSub:"SOL 1 $rkuSOL-ի համար, սթեյք ÷ առաջարկից։",
          statPrice:"$rkuSOL-ի գին",
          statPriceSub:"TVL ÷ առաջարկից (DefiLlama, Phantom)։",
          chartTitle:"Սթեյքինգի առաջընթաց",
          chartTag:"TVL · USD · Ամենօրյա",
          chartIntro:"Պուլի ընդհանուր արգելափակված արժեքը, օր օրի, այն ժամանակվանից, երբ DefiLlama-ն սկսեց հետևել Raiku Staked SOL-ին 2026 թվականի սեպտեմբերի 19-ին։",
          range30:"Վերջին 30 օրը",
          rangeAll:"Ամբողջ ժամանակ",
          chg30Label:"30-օրյա փոփոխություն",
          chg7Label:"7-օրյա փոփոխություն",
          athNow:"Հիմա",
          athOf:"բոլոր ժամանակների առավելագույնից",
          athHigh:"Բոլոր ժամանակների առավելագույն",
          pointsTitle:"Պահողների միավորներ",
          pointsTag:"Ֆարմինգ · Կարգավիճակ",
          pointsStatusTitle:"Դեռ պաշտոնական միավորների ծրագիր չկա",
          pointsStatusBody:"Մինչ այս սնապշոտը, Raiku-ն չի վարում հանրային միավորների ծրագիր $rkuSOL պահողների համար, և ոչ մի միավորների գումար պաշտոնապես ոչ մի տեղ չի հրապարակվում։ Այն, ինչ պահողները վաստակում են այսօր, եկամտաբերությունն է՝ վերևի APY-ն, որը վճարվում է $rkuSOL-ի աճող փոխարժեքի միջոցով։ Եթե Raiku-ն հայտարարի միավորների ծրագիր, այն նախ կհայտնվի Raiku-ի պաշտոնական ալիքներում — ցանկացած ոչ պաշտոնական միավորների պնդմանը զգուշությամբ վերաբերվեք։",
          trackerTitle:"Ձեր սեփական միավորների օրագիրը",
          trackerNote:"Ֆարմում եք միավորներ այն հարթակներում, որոնք պարգևատրում են $rkuSOL ակտիվությունը։ Պահեք ընթացիկ հաշվարկ այստեղ։ Գրառումները ապրում են միայն այնքան ժամանակ, քանի դեռ այս էջը բաց է — ոչինչ չի պահվում և ոչ մի տեղ չի ուղարկվում։",
          platformLabel:"Հարթակ",
          pointsLabel:"Միավորներ",
          noteLabel:"Նշում (ըստ ցանկության)",
          addBtn:"Ավելացնել գրառում",
          optOther:"Այլ",
          emptyLog:"Դեռ գրառումներ չկան։",
          totalPoints:"Ընդհանուր գրանցված միավորներ",
          deleteLabel:"Ջնջել",
          aboutTitle:"Որտեղից է գալիս եկամտաբերությունը",
          aboutTag:"$rkuSOL · Վաստակ",
          aboutIntro:"Սովորական իրացվելի սթեյքինգի թոքենը վաստակում է գնաճի պարգևներից և առավելագույնը MEV-ից։ $rkuSOL-ը ավելացնում է երրորդ աղբյուրը՝ Raiku-ի բլոկ-տարածության համակարգման աճուրդների եկամուտը։",
          earn1T:"Սթեյքինգի պարգևներ",
          earn1B:"Raiku-ի վալիդատորի հետ սթեյք արված SOL-ը վաստակում է Solana ցանցի գնաճի պարգևները։ Վալիդատորը վերցնում է 0% միջնորդավճար և 0% MEV միջնորդավճար, այնպես որ պարգևները ամբողջությամբ գնում են սթեյքերներին։",
          earn2T:"MEV",
          earn2B:"Առավելագույն արդյունահանելի արժեքը, որը վալիդատորը բռնում է բլոկներ արտադրելիս, բաժանվում է պուլի հետ՝ ժամանակի ընթացքում բարձրացնելով $rkuSOL-ի փոխարժեքը։",
          earn3T:"Աճուրդի եկամուտ",
          earn3B:"Raiku-ն վաճառում է երաշխավորված բլոկ-տարածություն Ahead-of-Time (AOT) և Just-in-Time (JIT) աճուրդների միջոցով այն առևտրային ֆիրմաներին, որոնց անհրաժեշտ է վստահ ներառում։ Այդ համակարգման եկամուտը վերադառնում է $rkuSOL պահողներին — առաջին անգամ Solana LST-ի համար։",
          howTitle:"Սթեյք երեք քայլով",
          howTag:"stake.raiku.com",
          step1:"Բացեք stake.raiku.com-ը և միացրեք Solana դրամապանակ, ինչպիսիք են Phantom-ը կամ Solflare-ը։",
          step2:"Մուտքագրեք SOL-ի գումարը և հաստատեք։ Փոխարենը կստանաք $rkuSOL օրվա փոխարժեքով։",
          step3:"Պահեք $rkuSOL-ը վաստակելու համար, օգտագործեք այն ամբողջ Solana DeFi-ում կամ ցանկացած պահին նույն էջից հետ փոխարկեք SOL-ի։",
          stakeBtn:"Սթեյք stake.raiku.com-ում",
          sourcesTitle:"Աղբյուրներ",
          srcLlama:"Այսօրվա TVL-ը և ամբողջ ամենօրյա TVL պատմությունը, ներառյալ բոլոր ժամանակների առավելագույնը։",
          srcPhantom:"$rkuSOL մինտի պահողների քանակը և շրջանառության մեջ գտնվող առաջարկը։",
          srcSanctum:"$rkuSOL-ի համար իրականացված APY վերջին 10 դարաշրջաններում։",
          srcRaiku:"Raiku-ի պաշտոնական սթեյքինգի էջը — ընդհանուր սթեյք արված SOL և կենդանի փոխարժեք։",
          srcCompass:"Վալիդատորի պրոֆիլ՝ միջնորդավճար, աշխատանքի ժամանակ և արդյունավետություն։",
          srcBrandName:"Ապրանքանիշ",
          srcBrand:"Այս էջի գույները և տառատեսակը հետևում են Raiku-ի պաշտոնական ապրանքանիշի փաթեթին՝ Paper, Ink և Geist։",
          footerLeft:"Անկախ համայնքային վահանակ։ Կապված չէ Raiku-ի հետ։",
          chartAria:"$rkuSOL-ի ընդհանուր արգելափակված արժեքի գծային գծապատկեր ԱՄՆ դոլարով",
          statScore:"Պահողների ընդհանուր միավոր",
          statScoreSub:"Բոլոր պահողների հաշվեկշիռ-օրերը միասին (1 $rkuSOL = օրական 1 միավոր), շղթայի առաջարկի պատմությունից։ Աճում է կենդանի։",
          liveBadge:"Կենդանի",
        },
        ku: {
          snapBadge:"Wêne · 25 Mijdar 2026",
          footerSnap:"WÊNE · 25 MIJDAR 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · TOMARA STAKING",
          langLabel:"Ziman",
          kicker:"Raiku · Staking a lîkîd li ser Solana",
          heroTitle:"Her SOL a bi Raiku re stake kirî, li ber çavên her kesî.",
          heroSub:"$rkuSOL tokena staking a lîkîd a Raiku ye. Ev rûpela giştî dişopîne çiqas SOL li pişt wê stake kirî ye, pool çiqas hêja ye, çend berîk wê digirin û ji destpêkê ve giştî çawa liviya ye — hemû ji çavkaniyên giştî yên têne piştrastkirin.",
          statStaked:"SOL a giştî ya stake kirî",
          heroFigSub:"Bi pool a validatoran a Raiku stake kirî ye û bi $rkuSOL tê temsîlkirin — tokenek ku di tevahiya Solana DeFi de lîkîd dimîne û qezenc dike.",
          statTvl:"Nirxa giştî ya kilîtkirî",
          statTvlSub:"Nirxa pool a staking bi dolarên Amerîkî (DefiLlama).",
          statHolders:"Xwediyên giştî",
          statHoldersSub:"Berîkên ku $rkuSOL digirin (Phantom).",
          statSupply:"Pêşkêşiya $rkuSOL",
          statSupplySub:"Tokenên di gerê de (Phantom).",
          statApy:"APY a staking",
          statApySub:"Berhema pêkhatî di 10 serdemên dawî de (Sanctum).",
          statRate:"Rêjeya guherînê",
          statRateSub:"SOL ji bo 1 $rkuSOL, ji stake ÷ pêşkêşiyê derdikeve.",
          statPrice:"Buhayê $rkuSOL",
          statPriceSub:"Ji TVL ÷ pêşkêşiyê derdikeve (DefiLlama, Phantom).",
          chartTitle:"Pêşketina staking",
          chartTag:"TVL · USD · Rojane",
          chartIntro:"Nirxa giştî ya kilîtkirî ya pool, roj bi roj, ji dema ku DefiLlama di 19 Îlona 2026an de dest bi şopandina Raiku Staked SOL kir.",
          range30:"30 rojên dawî",
          rangeAll:"Hemû dem",
          chg30Label:"Guhertina 30 rojan",
          chg7Label:"Guhertina 7 rojan",
          athNow:"Niha",
          athOf:"ji bilindtirîna hemû deman",
          athHigh:"Bilindtirîna hemû deman",
          pointsTitle:"Pûanên xwediyan",
          pointsTag:"Farming · Rewş",
          pointsStatusTitle:"Hê bernameyek pûanê ya fermî tune",
          pointsStatusBody:"Heta vê wêneyê, Raiku ji bo xwediyên $rkuSOL bernameyek pûanê ya giştî nagerîne û tu giştiyek pûanê bi fermî li tu derê nayê weşandin. Tiştê ku xwedî îro qezenc dikin berhem e: APY a li jor, ku bi rêjeya guherînê ya bilindbûyî ya $rkuSOL tê dayîn. Ger Raiku bernameyek pûanê ragihîne, ew ê pêşî li ser kanalên fermî yên Raiku xuya bibe — bi her îdiaya pûanê ya nefermî re bi baldarî tevbigerin.",
          trackerTitle:"Tomara pûanê ya xwe",
          trackerNote:"Hûn li ser platformên ku çalakiya $rkuSOL xelat dikin pûan farm dikin? Li vir hesabek bidomînin. Têketin tenê dema ku ev rûpel vekirî ye dijîn — tiştek nayê hilanîn û nayê şandin tu derê.",
          platformLabel:"Platform",
          pointsLabel:"Pûan",
          noteLabel:"Nîşe (vebijarkî)",
          addBtn:"Têketinê zêde bike",
          optOther:"Yên din",
          emptyLog:"Hê têketin tune.",
          totalPoints:"Pûanên tomarkirî yên giştî",
          deleteLabel:"Jê bibe",
          aboutTitle:"Berhem ji ku tê",
          aboutTag:"$rkuSOL · Qezenc",
          aboutIntro:"Tokenek staking a lîkîd a asayî ji xelatên enflasyonê û herî zêde ji MEV qezenc dike. $rkuSOL çavkaniyek sêyem lê zêde dike: dahata mezatên hevrêziya blockspace a Raiku.",
          earn1T:"Xelatên staking",
          earn1B:"SOL a bi validator a Raiku re stake kirî xelatên enflasyonê yên tora Solana qezenc dike. Validator 0% komîsyon û 0% komîsyona MEV digire, ji ber vê yekê xelat bi tevahî diçin stakeran.",
          earn2T:"MEV",
          earn2B:"Nirxa herî zêde ya tê derxistin ku validator di dema hilberîna blokan de digire bi pool re tê parvekirin, bi demê re rêjeya guherînê ya $rkuSOL bilind dike.",
          earn3T:"Dahata mezatê",
          earn3B:"Raiku blockspace a garantîkirî bi mezatên Ahead-of-Time (AOT) û Just-in-Time (JIT) difroşe fîrmayên bazirganiyê yên ku hewceyî tevlîbûna misoger in. Ew dahata hevrêziyê vedigere xwediyên $rkuSOL — cara yekem ji bo LSTyek Solana.",
          howTitle:"Di sê gavan de stake bikin",
          howTag:"stake.raiku.com",
          step1:"stake.raiku.com vekin û berîkek Solana wekî Phantom an Solflare girêdin.",
          step2:"Hejmarek SOL binivîsin û piştrast bikin. Li hember wê hûn bi rêjeya guherînê ya rojê $rkuSOL distînin.",
          step3:"Ji bo qezencê $rkuSOL bigirin, wê di tevahiya Solana DeFi de bikar bînin, an jî ji heman rûpelê di her demê de vegerînin SOL.",
          stakeBtn:"Li stake.raiku.com stake bikin",
          sourcesTitle:"Çavkanî",
          srcLlama:"TVL a îro û dîroka TVL a rojane ya tevahî, bilindtirîna hemû deman jî di nav de.",
          srcPhantom:"Hejmara xwediyan û pêşkêşiya gerê ya mînta $rkuSOL.",
          srcSanctum:"APY a pêkhatî ji bo $rkuSOL di 10 serdemên dawî de.",
          srcRaiku:"Rûpela staking a fermî ya Raiku — SOL a giştî ya stake kirî û rêjeya guherînê ya zindî.",
          srcCompass:"Profîla validator: komîsyon, dema xebatê û performans.",
          srcBrandName:"Marka",
          srcBrand:"Reng û tîpografiya vê rûpelê li pey pakêta markayê ya fermî ya Raiku diçe: Paper, Ink û Geist.",
          footerLeft:"Panelek civakê ya serbixwe. Bi Raiku ve ne girêdayî ye.",
          chartAria:"Nexşeya xêzê ya nirxa giştî ya kilîtkirî ya $rkuSOL bi dolarên Amerîkî",
          statScore:"Pûana giştî ya xwediyan",
          statScoreSub:"Rojên hevsengiyê yên hemû xwediyan bi hev re (1 $rkuSOL = rojê 1 pûan), ji dîroka pêşkêşiyê ya li ser zincîrê. Zindî mezin dibe.",
          liveBadge:"Zindî",
        },
        ig: {
          snapBadge:"Foto oge · 25 Nov 2026",
          footerSnap:"FOTO OGE · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · AKWỤKWỌ STAKING",
          langLabel:"Asụsụ",
          kicker:"Raiku · Staking mmiri na Solana",
          heroTitle:"SOL ọ bụla ejiri Raiku stake, n'ihu onye ọ bụla.",
          heroSub:"$rkuSOL bụ token staking mmiri nke Raiku. Ibe ọha a na-eso ego ole SOL ejiri stake n'azụ ya, ego ole pool ahụ bara, akpa ego ole na-ejide ya na otu ngụkọta si megharịa kemgbe mmalite — ha niile site na isi mmalite ọha enwere ike ịkwado.",
          statStaked:"Ngụkọta SOL ejiri stake",
          heroFigSub:"Ejiri stake site na pool validator nke Raiku ma $rkuSOL nọchiri anya ya — token nke na-aga n'ihu na-enweta ego ka ọ na-anọgide na-eme mmiri na Solana DeFi niile.",
          statTvl:"Ngụkọta uru akpọchiri",
          statTvlSub:"Uru dollar America nke pool staking (DefiLlama).",
          statHolders:"Ngụkọta ndị na-ejide",
          statHoldersSub:"Akpa ego na-ejide $rkuSOL (Phantom).",
          statSupply:"Nnyefe $rkuSOL",
          statSupplySub:"Token ndị nọ na mgbasa (Phantom).",
          statApy:"APY staking",
          statApySub:"Mkpụrụ emere n'ezie na oge 10 ikpeazụ (Sanctum).",
          statRate:"Ọnụego mgbanwe",
          statRateSub:"SOL maka 1 $rkuSOL, sitere na stake ÷ nnyefe.",
          statPrice:"Ọnụahịa $rkuSOL",
          statPriceSub:"Sitere na TVL ÷ nnyefe (DefiLlama, Phantom).",
          chartTitle:"Ọganihu staking",
          chartTag:"TVL · USD · Kwa ụbọchị",
          chartIntro:"Ngụkọta uru akpọchiri nke pool, ụbọchị site na ụbọchị, kemgbe DefiLlama malitere iso Raiku Staked SOL na 19 Septemba 2026.",
          range30:"Ụbọchị 30 ikpeazụ",
          rangeAll:"Oge niile",
          chg30Label:"Mgbanwe ụbọchị 30",
          chg7Label:"Mgbanwe ụbọchị 7",
          athNow:"Ugbu a",
          athOf:"nke kachasị elu oge niile",
          athHigh:"Kachasị elu oge niile",
          pointsTitle:"Isi ndị na-ejide",
          pointsTag:"Farming · Ọnọdụ",
          pointsStatusTitle:"Ọ dịghị mmemme isi gọọmentị ugbu a",
          pointsStatusBody:"Ruo foto oge a, Raiku anaghị arụ mmemme isi ọha maka ndị na-ejide $rkuSOL, ọ dịghịkwa ngụkọta isi e bipụtara n'ihu ọha n'ebe ọ bụla. Ihe ndị na-ejide na-enweta taa bụ mkpụrụ: APY dị n'elu, nke a na-akwụ site na ọnụego mgbanwe $rkuSOL na-arị elu. Ọ bụrụ na Raiku ekwupụta mmemme isi, ọ ga-apụta mbụ na ọwa gọọmentị Raiku — jiri nlezianya meso nkwupụta isi ọ bụla na-abụghị gọọmentị.",
          trackerTitle:"Ndekọ isi nke gị",
          trackerNote:"Ị na-eme farming isi na platform ndị na-akwụghachi ọrụ $rkuSOL? Debe ọnụọgụ na-aga n'ihu ebe a. Ndenye na-adị ndụ naanị ka ibe a na-emeghe — ọ dịghị ihe a na-echekwa ma ọ bụ ziga n'ebe ọ bụla.",
          platformLabel:"Platform",
          pointsLabel:"Isi",
          noteLabel:"Ndetu (nhọrọ)",
          addBtn:"Tinye ndenye",
          optOther:"Ndị ọzọ",
          emptyLog:"Ọ dịghị ndenye ugbu a.",
          totalPoints:"Ngụkọta isi edebanyere",
          deleteLabel:"Hichapụ",
          aboutTitle:"Ebe mkpụrụ si bịa",
          aboutTag:"$rkuSOL · Ego a na-enweta",
          aboutIntro:"Token staking mmiri nkịtị na-enweta ego site na ụgwọ ọrụ ọnụ ahịa na, nke kachasị, MEV. $rkuSOL na-agbakwunye isi mmalite nke atọ: ego sitere na ahịa nhazi blockspace nke Raiku.",
          earn1T:"Ụgwọ ọrụ staking",
          earn1B:"SOL ejiri validator Raiku stake na-enweta ụgwọ ọrụ ọnụ ahịa nke netwọk Solana. Validator na-ewere kọmịshọn 0% na kọmịshọn MEV 0%, ya mere ụgwọ ọrụ na-aga kpamkpam nye ndị staker.",
          earn2T:"MEV",
          earn2B:"Uru kachasị enwere ike iwepụta nke validator na-ejide mgbe ọ na-emepụta block ka a na-ekesa na pool, na-ebuli ọnụego mgbanwe $rkuSOL ka oge na-aga.",
          earn3T:"Ego ahịa",
          earn3B:"Raiku na-ere blockspace ekwe nkwa site na ahịa Ahead-of-Time (AOT) na Just-in-Time (JIT) nye ụlọ ọrụ azụmaahịa chọrọ ntinye doro anya. Ego nhazi ahụ na-alaghachi nye ndị na-ejide $rkuSOL — nke mbụ maka LST Solana.",
          howTitle:"Stake na nzọụkwụ atọ",
          howTag:"stake.raiku.com",
          step1:"Meghee stake.raiku.com ma jikọọ akpa ego Solana dị ka Phantom ma ọ bụ Solflare.",
          step2:"Tinye ego SOL ma kwado. Na nkwụghachi ị na-enweta $rkuSOL na ọnụego mgbanwe ụbọchị ahụ.",
          step3:"Jide $rkuSOL iji nweta ego, jiri ya na Solana DeFi niile, ma ọ bụ gbanwee ya azụ na SOL n'oge ọ bụla site na otu ibe ahụ.",
          stakeBtn:"Stake na stake.raiku.com",
          sourcesTitle:"Isi mmalite",
          srcLlama:"TVL nke taa na akụkọ TVL kwa ụbọchị zuru ezu, gụnyere nke kachasị elu oge niile.",
          srcPhantom:"Ọnụọgụ ndị na-ejide na nnyefe na-agagharị nke mint $rkuSOL.",
          srcSanctum:"APY emere n'ezie maka $rkuSOL na oge 10 ikpeazụ.",
          srcRaiku:"Ibe staking gọọmentị nke Raiku — ngụkọta SOL ejiri stake na ọnụego mgbanwe ndụ.",
          srcCompass:"Profaịl validator: kọmịshọn, oge ọrụ na arụmọrụ.",
          srcBrandName:"Akara",
          srcBrand:"Agba na mkpụrụedemede nke ibe a na-eso ngwugwu akara gọọmentị nke Raiku: Paper, Ink na Geist.",
          footerLeft:"Dashboard obodo nwere onwe ya. Ọ naghị ejikọta na Raiku.",
          chartAria:"Chaat ahịrị nke ngụkọta uru akpọchiri nke $rkuSOL na dollar America",
          statScore:"Ngụkọta akara ndị na-ejide",
          statScoreSub:"Ụbọchị nguzozi nke ndị na-ejide niile ọnụ (1 $rkuSOL = isi 1 kwa ụbọchị), site na akụkọ nnyefe n'elu chain. Ọ na-eto na ndụ.",
          liveBadge:"Ndụ",
        },
        so: {
          snapBadge:"Sawir · 25 Noof 2026",
          footerSnap:"SAWIR · 25 NOOF 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · DIIWAANKA STAKING",
          langLabel:"Luqad",
          kicker:"Raiku · Staking dareere ah Solana",
          heroTitle:"SOL kasta oo Raiku lagu stake gareeyay, hortiisa qof walba.",
          heroSub:"$rkuSOL waa token-ka staking-ga dareeraha ah ee Raiku. Boggan guud wuxuu la socdaa inta SOL ee gadaashiisa lagu stake gareeyay, inta pool-ku qiimo leeyahay, inta boorso ee haya, iyo sida wadarta u dhaqaaqday tan iyo markii la bilaabay — dhammaan ilo guud oo la xaqiijin karo.",
          statStaked:"Wadarta SOL ee la stake gareeyay",
          heroFigSub:"Waxaa lagu stake gareeyay pool-ka xaqiijiyayaasha Raiku waxaana matala $rkuSOL — token sii wada inuu kasbado isagoo dareere ku ah Solana DeFi oo dhan.",
          statTvl:"Wadarta qiimaha la xiray",
          statTvlSub:"Qiimaha pool-ka staking ee doollarka Maraykanka (DefiLlama).",
          statHolders:"Wadarta hayayaasha",
          statHoldersSub:"Boorsooyinka haya $rkuSOL (Phantom).",
          statSupply:"Sahayda $rkuSOL",
          statSupplySub:"Token-nada wareegaya (Phantom).",
          statApy:"APY-ga staking",
          statApySub:"Wax-soo-saarka la xaqiijiyay 10-kii xilli ee ugu dambeeyay (Sanctum).",
          statRate:"Heerka is-weydaarsiga",
          statRateSub:"SOL 1 $rkuSOL, oo ka soo jeeda stake ÷ sahayda.",
          statPrice:"Qiimaha $rkuSOL",
          statPriceSub:"Ka soo jeeda TVL ÷ sahayda (DefiLlama, Phantom).",
          chartTitle:"Horumarinta staking",
          chartTag:"TVL · USD · Maalinle",
          chartIntro:"Wadarta qiimaha la xiray ee pool-ka, maalin maalin, tan iyo markii DefiLlama bilowday la socodka Raiku Staked SOL 19 Sebtembar 2026.",
          range30:"30-kii maalmood ee ugu dambeeyay",
          rangeAll:"Waqtiga oo dhan",
          chg30Label:"Isbeddelka 30 maalmood",
          chg7Label:"Isbeddelka 7 maalmood",
          athNow:"Hadda",
          athOf:"ka ugu sarreeya waqtiga oo dhan",
          athHigh:"Ka ugu sarreeya waqtiga oo dhan",
          pointsTitle:"Dhibcaha hayayaasha",
          pointsTag:"Farming · Xaalad",
          pointsStatusTitle:"Wali ma jiro barnaamij dhibco oo rasmi ah",
          pointsStatusBody:"Ilaa sawirkan, Raiku ma wado barnaamij dhibco oo guud oo loogu talagalay hayayaasha $rkuSOL, mana jiro wadarta dhibco oo si rasmi ah meelna looga daabacay. Waxa hayayaashu maanta kasbadaan waa wax-soo-saar: APY-ga kor ku xusan, oo lagu bixiyo heerka is-weydaarsiga ee kordhaya ee $rkuSOL. Haddii Raiku ku dhawaaqo barnaamij dhibco, wuxuu marka hore ka soo muuqan doonaa kanaallada rasmiga ah ee Raiku — si taxaddar leh u dhaqan sheegasho kasta oo dhibco oo aan rasmi ahayn.",
          trackerTitle:"Diiwaankaaga dhibcaha",
          trackerNote:"Ma waxaad ku farmaysaa dhibco madalyo abaalmarin siiya hawsha $rkuSOL? Halkan ku hay tirin socota. Galitaannadu waxay noolaadaan inta boggan furan yahay oo keliya — waxba lama kaydinayo lamana dirayo meelna.",
          platformLabel:"Madal",
          pointsLabel:"Dhibco",
          noteLabel:"Xusuus (ikhtiyaari)",
          addBtn:"Ku dar galitaan",
          optOther:"Kale",
          emptyLog:"Wali galitaan ma jiro.",
          totalPoints:"Wadarta dhibcaha la diiwaangeliyay",
          deleteLabel:"Tirtir",
          aboutTitle:"Halka wax-soo-saarku ka yimaado",
          aboutTag:"$rkuSOL · Dakhli",
          aboutIntro:"Token staking dareere ah oo caadi ah wuxuu ka kasbadaa abaalmarinnada sicir-bararka iyo ugu badnaan MEV. $rkuSOL waxay ku dartaa il saddexaad: dakhliga ka yimaada xaraashyada isku-duwidda blockspace ee Raiku.",
          earn1T:"Abaalmarinnada staking",
          earn1B:"SOL-ka lagu stake gareeyay xaqiijiyaha Raiku wuxuu kasbadaa abaalmarinnada sicir-bararka ee shabakadda Solana. Xaqiijiyuhu wuxuu qaataa 0% guddi iyo 0% guddi MEV, sidaas darteed abaalmarinnadu waxay si buuxda u tagaan staker-rada.",
          earn2T:"MEV",
          earn2B:"Qiimaha ugu badan ee la soo saari karo ee xaqiijiyuhu qabto inta uu soo saarayo blocks-ka waxaa lala wadaagaa pool-ka, taasoo kor u qaada heerka is-weydaarsiga ee $rkuSOL waqti ka dib.",
          earn3T:"Dakhliga xaraashka",
          earn3B:"Raiku waxay iibisaa blockspace la dammaanad qaaday iyadoo loo marayo xaraashyada Ahead-of-Time (AOT) iyo Just-in-Time (JIT) shirkadaha ganacsiga ee u baahan ku-darid hubaal ah. Dakhliga isku-duwiddaas wuxuu ku noqdaa hayayaasha $rkuSOL — markii ugu horreysay LST Solana.",
          howTitle:"Ku stake saddex tallaabo",
          howTag:"stake.raiku.com",
          step1:"Fur stake.raiku.com oo ku xidh boorso Solana sida Phantom ama Solflare.",
          step2:"Geli qaddar SOL oo xaqiiji. Beddelkeeda waxaad helaysaa $rkuSOL heerka is-weydaarsiga maalinta.",
          step3:"Hay $rkuSOL si aad u kasbato, ku isticmaal Solana DeFi oo dhan, ama wakhti kasta boggaas ka soo celi SOL.",
          stakeBtn:"Ku stake stake.raiku.com",
          sourcesTitle:"Ilo",
          srcLlama:"TVL-ga maanta iyo taariikhda TVL ee maalinlaha ah oo buuxda, oo ay ku jirto ka ugu sarreeya waqtiga oo dhan.",
          srcPhantom:"Tirada hayayaasha iyo sahayda wareegaysa ee mint-ga $rkuSOL.",
          srcSanctum:"APY-ga la xaqiijiyay ee $rkuSOL 10-kii xilli ee ugu dambeeyay.",
          srcRaiku:"Bogga staking ee rasmiga ah ee Raiku — wadarta SOL ee la stake gareeyay iyo heerka is-weydaarsiga ee tooska ah.",
          srcCompass:"Astaanta xaqiijiyaha: guddi, waqtiga shaqada iyo waxqabadka.",
          srcBrandName:"Calaamad",
          srcBrand:"Midabyada iyo qoraalka boggan waxay raacaan xirmada calaamadda rasmiga ah ee Raiku: Paper, Ink iyo Geist.",
          footerLeft:"Dashboard bulsho oo madax-bannaan. Kuma xidhna Raiku.",
          chartAria:"Jaantuska xariiqda ee wadarta qiimaha la xiray ee $rkuSOL oo doollarka Maraykanka ah",
          statScore:"Wadarta dhibcaha hayayaasha",
          statScoreSub:"Maalmaha-haraaga ee hayayaasha oo dhan wadajir (1 $rkuSOL = 1 dhibic maalintii), oo ka yimid taariikhda sahayda ee silsiladda. Wuxuu u koraa si toos ah.",
          liveBadge:"Toos",
        },
        mg: {
          snapBadge:"Sary · 25 Nov 2026",
          footerSnap:"SARY · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REJISTRA STAKING",
          langLabel:"Fiteny",
          kicker:"Raiku · Staking ranoka ao amin'ny Solana",
          heroTitle:"Ny SOL rehetra natsangana tamin'ny Raiku, eo anatrehan'ny rehetra.",
          heroSub:"$rkuSOL dia token staking ranoka an'ny Raiku. Ity pejy ampahibemaso ity dia manara-maso ny habetsahan'ny SOL natsangana ao ambadika, ny lanjan'ny pool, ny isan'ny kitapo mitahiry azy ary ny fihetsiky ny fitambarana hatramin'ny nanombohana — avy amin'ny loharano ampahibemaso azo hamarinina avokoa.",
          statStaked:"SOL natsangana manontolo",
          heroFigSub:"Natsangana tamin'ny alalan'ny pool mpanamarina an'ny Raiku ary asehon'ny $rkuSOL — token izay manohy mahazo vola nefa mijanona ho ranoka ao amin'ny Solana DeFi rehetra.",
          statTvl:"Sanda voahidy manontolo",
          statTvlSub:"Ny sandan'ny pool staking amin'ny dolara amerikana (DefiLlama).",
          statHolders:"Mpihazona manontolo",
          statHoldersSub:"Kitapo mitahiry $rkuSOL (Phantom).",
          statSupply:"Famatsiana $rkuSOL",
          statSupplySub:"Token mivezivezy (Phantom).",
          statApy:"APY staking",
          statApySub:"Vokatra tena azo tamin'ny vanim-potoana 10 farany (Sanctum).",
          statRate:"Tahan'ny fifanakalozana",
          statRateSub:"SOL ho an'ny 1 $rkuSOL, avy amin'ny stake ÷ famatsiana.",
          statPrice:"Vidin'ny $rkuSOL",
          statPriceSub:"Avy amin'ny TVL ÷ famatsiana (DefiLlama, Phantom).",
          chartTitle:"Fandrosoan'ny staking",
          chartTag:"TVL · USD · Isan'andro",
          chartIntro:"Ny sanda voahidy manontolo an'ny pool, andro isan'andro, hatramin'ny nanombohan'ny DefiLlama nanara-maso ny Raiku Staked SOL tamin'ny 19 Septambra 2026.",
          range30:"30 andro farany",
          rangeAll:"Ny fotoana rehetra",
          chg30Label:"Fiovana 30 andro",
          chg7Label:"Fiovana 7 andro",
          athNow:"Ankehitriny",
          athOf:"amin'ny avo indrindra hatrizay",
          athHigh:"Avo indrindra hatrizay",
          pointsTitle:"Isan'ny mpihazona",
          pointsTag:"Farming · Toe-javatra",
          pointsStatusTitle:"Tsy mbola misy fandaharan'isa ofisialy",
          pointsStatusBody:"Hatramin'ity sary ity, Raiku dia tsy mampandeha fandaharan'isa ampahibemaso ho an'ny mpihazona $rkuSOL, ary tsy misy fitambaran'isa avoaka ofisialy na aiza na aiza. Ny azo'ny mpihazona ankehitriny dia vokatra: ny APY etsy ambony, izay aloan'ny tahan'ny fifanakalozana miakatra an'ny $rkuSOL. Raha Raiku manambara fandaharan'isa, dia hiseho voalohany amin'ny fantsona ofisialin'ny Raiku izany — mitandrema amin'ny filazana isa tsy ofisialy rehetra.",
          trackerTitle:"Ny diarinao manokana",
          trackerNote:"Manao farming isa amin'ny sehatra manome valisoa ny hetsika $rkuSOL ve ianao? Tehirizo eto ny fanisana mitohy. Ny fidirana dia velona raha mbola misokatra ity pejy ity ihany — tsy misy zavatra tehirizina na alefa na aiza na aiza.",
          platformLabel:"Sehatra",
          pointsLabel:"Isa",
          noteLabel:"Fanamarihana (tsy voatery)",
          addBtn:"Ampio fidirana",
          optOther:"Hafa",
          emptyLog:"Tsy mbola misy fidirana.",
          totalPoints:"Isa voarakitra manontolo",
          deleteLabel:"Fafao",
          aboutTitle:"Avy aiza ny vokatra",
          aboutTag:"$rkuSOL · Fidiram-bola",
          aboutIntro:"Ny token staking ranoka mahazatra dia mahazo avy amin'ny valisoan'ny fisondrotan'ny vidim-piainana ary raha be indrindra MEV. $rkuSOL dia manampy loharano fahatelo: ny fidiram-bola avy amin'ny lavantin'ny fandrindrana blockspace an'ny Raiku.",
          earn1T:"Valisoan'ny staking",
          earn1B:"Ny SOL natsangana tamin'ny mpanamarina an'ny Raiku dia mahazo ny valisoan'ny fisondrotan'ny vidim-piainana ao amin'ny tambajotra Solana. Ny mpanamarina dia maka komisiona 0% sy komisiona MEV 0%, ka ny valisoa dia mankany amin'ny staker manontolo.",
          earn2T:"MEV",
          earn2B:"Ny sanda ambony indrindra azo alaina izay azon'ny mpanamarina rehefa mamokatra block dia zaraina amin'ny pool, izay mampitombo ny tahan'ny fifanakalozana an'ny $rkuSOL rehefa mandeha ny fotoana.",
          earn3T:"Fidiram-bola avy amin'ny lavanty",
          earn3B:"Raiku dia mivarotra blockspace azo antoka amin'ny alalan'ny lavanty Ahead-of-Time (AOT) sy Just-in-Time (JIT) amin'ny orinasa ara-barotra izay mila fampidirana azo antoka. Io fidiram-bola fandrindrana io dia miverina amin'ny mpihazona $rkuSOL — voalohany ho an'ny LST Solana.",
          howTitle:"Mametraha amin'ny dingana telo",
          howTag:"stake.raiku.com",
          step1:"Sokafy ny stake.raiku.com ary ampifandraiso ny kitapo Solana toy ny Phantom na Solflare.",
          step2:"Ampidiro ny vola SOL ary hamarino. Ho takalony dia hahazo $rkuSOL ianao amin'ny tahan'ny fifanakalozana androany.",
          step3:"Tahiry ny $rkuSOL mba hahazoana, ampiasao ao amin'ny Solana DeFi rehetra, na avereno amin'ny SOL amin'ny fotoana rehetra avy amin'ny pejy iray ihany.",
          stakeBtn:"Mametraha ao amin'ny stake.raiku.com",
          sourcesTitle:"Loharano",
          srcLlama:"Ny TVL anio sy ny tantaran'ny TVL isan'andro feno, anisan'izany ny avo indrindra hatrizay.",
          srcPhantom:"Ny isan'ny mpihazona sy ny famatsiana mivezivezy an'ny mint $rkuSOL.",
          srcSanctum:"APY tena azo ho an'ny $rkuSOL tamin'ny vanim-potoana 10 farany.",
          srcRaiku:"Ny pejy staking ofisialin'ny Raiku — SOL natsangana manontolo sy ny tahan'ny fifanakalozana mivantana.",
          srcCompass:"Mombamomba ny mpanamarina: komisiona, fotoana fiasana ary fahombiazana.",
          srcBrandName:"Marika",
          srcBrand:"Ny loko sy ny soratra amin'ity pejy ity dia manaraka ny fonosana marika ofisialin'ny Raiku: Paper, Ink ary Geist.",
          footerLeft:"Tontonana fiarahamonina mahaleo tena. Tsy mifandray amin'ny Raiku.",
          chartAria:"Kisary tsipika momba ny sanda voahidy manontolo an'ny $rkuSOL amin'ny dolara amerikana",
          statScore:"Isan'ny mpihazona manontolo",
          statScoreSub:"Andro-sisa an'ny mpihazona rehetra mitambatra (1 $rkuSOL = isa 1 isan'andro), avy amin'ny tantaran'ny famatsiana on-chain. Mitombo mivantana.",
          liveBadge:"Mivantana",
        },
        ht: {
          snapBadge:"Foto · 25 Nov 2026",
          footerSnap:"FOTO · 25 NOV 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · LIV STAKING",
          langLabel:"Lang",
          kicker:"Raiku · Staking likid sou Solana",
          heroTitle:"Chak SOL yo stake ak Raiku, devan tout moun.",
          heroSub:"$rkuSOL se token staking likid Raiku a. Paj piblik sa a swiv konbyen SOL yo stake dèyè li, konbyen pool la vo, konbyen bous ki kenbe li, epi kijan total la deplase depi lansman — tout soti nan sous piblik ou ka verifye.",
          statStaked:"Total SOL yo stake",
          heroFigSub:"Yo stake li atravè pool validatè Raiku yo epi $rkuSOL reprezante li — yon token ki kontinye genyen pandan li rete likid nan tout Solana DeFi.",
          statTvl:"Total valè ki bloke",
          statTvlSub:"Valè pool staking la an dola ameriken (DefiLlama).",
          statHolders:"Total moun ki kenbe",
          statHoldersSub:"Bous ki kenbe $rkuSOL (Phantom).",
          statSupply:"Rezèv $rkuSOL",
          statSupplySub:"Token ki an sikilasyon (Phantom).",
          statApy:"APY staking",
          statApySub:"Rendeman yo reyalize nan 10 epòk pase yo (Sanctum).",
          statRate:"To echanj",
          statRateSub:"SOL pou 1 $rkuSOL, soti nan stake ÷ rezèv.",
          statPrice:"Pri $rkuSOL",
          statPriceSub:"Soti nan TVL ÷ rezèv (DefiLlama, Phantom).",
          chartTitle:"Pwogrè staking",
          chartTag:"TVL · USD · Chak jou",
          chartIntro:"Total valè ki bloke nan pool la, jou apre jou, depi DefiLlama te kòmanse swiv Raiku Staked SOL 19 Septanm 2026.",
          range30:"30 jou pase",
          rangeAll:"Tout tan",
          chg30Label:"Chanjman 30 jou",
          chg7Label:"Chanjman 7 jou",
          athNow:"Kounye a",
          athOf:"nan pi wo nan tout tan",
          athHigh:"Pi wo nan tout tan",
          pointsTitle:"Pwen moun ki kenbe",
          pointsTag:"Farming · Estati",
          pointsStatusTitle:"Pa gen pwogram pwen ofisyèl ankò",
          pointsStatusBody:"Jiska foto sa a, Raiku pa jere okenn pwogram pwen piblik pou moun ki kenbe $rkuSOL, epi okenn total pwen pa pibliye ofisyèlman okenn kote. Sa moun ki kenbe yo genyen jodi a se rendeman: APY anwo a, yo peye atravè to echanj $rkuSOL k ap monte. Si Raiku anonse yon pwogram pwen, li pral parèt anvan nan chanèl ofisyèl Raiku yo — trete nenpòt reklamasyon pwen ki pa ofisyèl ak prekosyon.",
          trackerTitle:"Jounal pwen pa ou",
          trackerNote:"W ap fè farming pwen sou platfòm ki rekonpanse aktivite $rkuSOL? Kenbe yon kont k ap kouri isit la. Antre yo viv sèlman pandan paj sa a louvri — anyen pa sove ni voye okenn kote.",
          platformLabel:"Platfòm",
          pointsLabel:"Pwen",
          noteLabel:"Nòt (opsyonèl)",
          addBtn:"Ajoute antre",
          optOther:"Lòt",
          emptyLog:"Pa gen antre ankò.",
          totalPoints:"Total pwen yo anrejistre",
          deleteLabel:"Efase",
          aboutTitle:"Ki kote rendeman an soti",
          aboutTag:"$rkuSOL · Revni",
          aboutIntro:"Yon token staking likid konvansyonèl genyen nan rekonpans enflasyon epi, nan pi bon ka, MEV. $rkuSOL ajoute yon twazyèm sous: revni nan vann piblik kowòdinasyon blockspace Raiku yo.",
          earn1T:"Rekonpans staking",
          earn1B:"SOL yo stake ak validatè Raiku a genyen rekonpans enflasyon rezo Solana a. Validatè a pran komisyon 0% ak komisyon MEV 0%, kidonk rekonpans yo ale nèt bay staker yo.",
          earn2T:"MEV",
          earn2B:"Valè maksimòm yo ka ekstrè ke validatè a kaptire pandan l ap pwodwi blok yo pataje ak pool la, sa ki monte to echanj $rkuSOL sou tan.",
          earn3T:"Revni vann piblik",
          earn3B:"Raiku vann blockspace garanti atravè vann piblik Ahead-of-Time (AOT) ak Just-in-Time (JIT) bay konpayi komès ki bezwen enklizyon sèten. Revni kowòdinasyon sa a tounen bay moun ki kenbe $rkuSOL — premye fwa pou yon LST Solana.",
          howTitle:"Stake nan twa etap",
          howTag:"stake.raiku.com",
          step1:"Louvri stake.raiku.com epi konekte yon bous Solana tankou Phantom oswa Solflare.",
          step2:"Antre yon montan SOL epi konfime. An retou ou resevwa $rkuSOL nan to echanj jou a.",
          step3:"Kenbe $rkuSOL pou genyen, itilize li nan tout Solana DeFi, oswa chanje li tounen an SOL nenpòt ki lè nan menm paj la.",
          stakeBtn:"Stake sou stake.raiku.com",
          sourcesTitle:"Sous",
          srcLlama:"TVL jodi a ak istwa TVL chak jou konplè, enkli pi wo nan tout tan.",
          srcPhantom:"Kantite moun ki kenbe ak rezèv k ap sikile nan mint $rkuSOL la.",
          srcSanctum:"APY yo reyalize pou $rkuSOL nan 10 epòk pase yo.",
          srcRaiku:"Paj staking ofisyèl Raiku a — total SOL yo stake ak to echanj an dirèk.",
          srcCompass:"Pwofil validatè: komisyon, tan fonksyonman ak pèfòmans.",
          srcBrandName:"Mak",
          srcBrand:"Koulè ak tipografi paj sa a swiv kit mak ofisyèl Raiku a: Paper, Ink ak Geist.",
          footerLeft:"Yon tablo kominote endepandan. Li pa afilye ak Raiku.",
          chartAria:"Grafik liy total valè ki bloke nan $rkuSOL an dola ameriken",
          statScore:"Total nòt moun ki kenbe",
          statScoreSub:"Jou-balans tout moun ki kenbe ansanm (1 $rkuSOL = 1 pwen pa jou), soti nan istwa rezèv on-chain. Li grandi an dirèk.",
          liveBadge:"An dirèk",
        },
        ca: {
          snapBadge:"Instantània · 25 nov. 2026",
          footerSnap:"INSTANTÀNIA · 25 NOV. 2026 · 23:36 WIB (UTC+7)",
          wordmarkSub:"$rkuSOL · REGISTRE DE STAKING",
          langLabel:"Idioma",
          kicker:"Raiku · Staking líquid a Solana",
          heroTitle:"Cada SOL stakeat amb Raiku, a la vista de tothom.",
          heroSub:"$rkuSOL és el token de staking líquid de Raiku. Aquesta pàgina pública segueix quant SOL hi ha stakeat al darrere, quant val el pool, quantes carteres el tenen i com s'ha mogut el total des del llançament — tot de fonts públiques i verificables.",
          statStaked:"Total de SOL stakeat",
          heroFigSub:"Stakeat a través del pool de validadors de Raiku i representat per $rkuSOL — un token que continua guanyant mentre es manté líquid a tot Solana DeFi.",
          statTvl:"Valor total bloquejat",
          statTvlSub:"El valor en dòlars americans del pool de staking (DefiLlama).",
          statHolders:"Total de titulars",
          statHoldersSub:"Carteres que tenen $rkuSOL (Phantom).",
          statSupply:"Oferta de $rkuSOL",
          statSupplySub:"Tokens en circulació (Phantom).",
          statApy:"APY de staking",
          statApySub:"Rendiment realitzat en les últimes 10 èpoques (Sanctum).",
          statRate:"Tipus de canvi",
          statRateSub:"SOL per 1 $rkuSOL, derivat de stake ÷ oferta.",
          statPrice:"Preu de $rkuSOL",
          statPriceSub:"Derivat de TVL ÷ oferta (DefiLlama, Phantom).",
          chartTitle:"Progrés del staking",
          chartTag:"TVL · USD · Diari",
          chartIntro:"El valor total bloquejat del pool, dia a dia, des que DefiLlama va començar a seguir Raiku Staked SOL el 19 de setembre de 2026.",
          range30:"Últims 30 dies",
          rangeAll:"Tot el temps",
          chg30Label:"Canvi de 30 dies",
          chg7Label:"Canvi de 7 dies",
          athNow:"Ara",
          athOf:"del màxim històric",
          athHigh:"Màxim històric",
          pointsTitle:"Punts dels titulars",
          pointsTag:"Farming · Estat",
          pointsStatusTitle:"Encara no hi ha programa de punts oficial",
          pointsStatusBody:"Fins a aquesta instantània, Raiku no gestiona cap programa de punts públic per als titulars de $rkuSOL, i cap total de punts no es publica oficialment enlloc. El que els titulars guanyen avui és rendiment: l'APY de dalt, que es paga a través del tipus de canvi creixent de $rkuSOL. Si Raiku anuncia un programa de punts, apareixerà primer als canals oficials de Raiku — tracteu qualsevol afirmació de punts no oficial amb precaució.",
          trackerTitle:"El teu propi registre de punts",
          trackerNote:"Farmeu punts en plataformes que recompensen l'activitat de $rkuSOL? Mantingueu un recompte aquí. Les entrades només viuen mentre aquesta pàgina és oberta — res no es desa ni s'envia enlloc.",
          platformLabel:"Plataforma",
          pointsLabel:"Punts",
          noteLabel:"Nota (opcional)",
          addBtn:"Afegeix entrada",
          optOther:"Altres",
          emptyLog:"Encara no hi ha entrades.",
          totalPoints:"Total de punts registrats",
          deleteLabel:"Suprimeix",
          aboutTitle:"D'on ve el rendiment",
          aboutTag:"$rkuSOL · Guanys",
          aboutIntro:"Un token de staking líquid convencional guanya de les recompenses d'inflació i, com a molt, de MEV. $rkuSOL hi afegeix una tercera font: els ingressos de les subhastes de coordinació de blockspace de Raiku.",
          earn1T:"Recompenses de staking",
          earn1B:"El SOL stakeat amb el validador de Raiku guanya les recompenses d'inflació de la xarxa Solana. El validador cobra un 0% de comissió i un 0% de comissió MEV, de manera que les recompenses van íntegrament als stakers.",
          earn2T:"MEV",
          earn2B:"El valor màxim extraïble que el validador captura mentre produeix blocs es comparteix amb el pool, cosa que fa pujar el tipus de canvi de $rkuSOL amb el temps.",
          earn3T:"Ingressos de subhastes",
          earn3B:"Raiku ven blockspace garantit mitjançant subhastes Ahead-of-Time (AOT) i Just-in-Time (JIT) a empreses de trading que necessiten una inclusió certa. Aquests ingressos de coordinació tornen als titulars de $rkuSOL — per primera vegada en un LST de Solana.",
          howTitle:"Stakeja en tres passos",
          howTag:"stake.raiku.com",
          step1:"Obriu stake.raiku.com i connecteu una cartera Solana com Phantom o Solflare.",
          step2:"Introduïu una quantitat de SOL i confirmeu. A canvi rebeu $rkuSOL al tipus de canvi del dia.",
          step3:"Mantingueu $rkuSOL per guanyar, utilitzeu-lo a tot Solana DeFi, o torneu-lo a convertir en SOL en qualsevol moment des de la mateixa pàgina.",
          stakeBtn:"Stakeja a stake.raiku.com",
          sourcesTitle:"Fonts",
          srcLlama:"El TVL d'avui i l'historial diari complet de TVL, inclòs el màxim històric.",
          srcPhantom:"Nombre de titulars i oferta en circulació del mint de $rkuSOL.",
          srcSanctum:"APY realitzat per a $rkuSOL en les últimes 10 èpoques.",
          srcRaiku:"La pàgina oficial de staking de Raiku — total de SOL stakeat i el tipus de canvi en directe.",
          srcCompass:"Perfil del validador: comissió, temps d'activitat i rendiment.",
          srcBrandName:"Marca",
          srcBrand:"Els colors i la tipografia d'aquesta pàgina segueixen el kit de marca oficial de Raiku: Paper, Ink i Geist.",
          footerLeft:"Un tauler comunitari independent. No està afiliat a Raiku.",
          chartAria:"Gràfic de línies del valor total bloquejat de $rkuSOL en dòlars americans",
          statScore:"Puntuació total dels titulars",
          statScoreSub:"Dies-saldo de tots els titulars junts (1 $rkuSOL = 1 punt al dia), de l'historial d'oferta on-chain. Creix en directe.",
          liveBadge:"En directe",
        },

      });

      /* ——— App logic ——— */
      var curLang = "en";
      var chartRange = "all";

      function dict() { return I18N[curLang] || I18N.en; }
      function nf(opts) { return new Intl.NumberFormat(LOCALES[curLang] || "en-US", opts || {}); }
      function fmtInt(v) { return nf({ maximumFractionDigits: 0 }).format(v); }
      function fmtUSD(v) { return "$" + nf({ maximumFractionDigits: 0 }).format(v); }
      function fmtUSDM(v) { return "$" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v / 1000000) + "M"; }
      function fmtDate(iso) {
        var p = iso.split("-");
        var m = MONTHS[curLang] || MONTHS.en;
        return parseInt(p[2], 10) + " " + m[parseInt(p[1], 10) - 1] + " " + p[0];
      }
      function fmtPct(v) {
        return (v < 0 ? "−" : "+") + nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(v)) + "%";
      }

      /* $rkuSOL USD price: pool exchange rate × live SOL price.
         Falls back to the baked TVL ÷ supply snapshot until the
         first live SOL price arrives (seconds after load). */
      function rkuPriceUSD(rate) {
        if (SNAP.solUSD && rate) return rate * SNAP.solUSD;
        return SNAP.supply ? SNAP.tvlUSD / SNAP.supply : 0;
      }
      /* Blackline Power (estimate): the holder's share of the Raiku
         validator's leader slots per year, from live on-chain validator
         data served by the price function (activated stake + leader
         slots in the current epoch). Not an official Raiku metric. */
      function blacklinePower(rku) {
        var v = SNAP.validator;
        if (!v || !(v.stakeSOL > 0) || !(v.leaderSlots > 0) || !(SNAP.supply > 0) || !(SNAP.stakedSOL > 0)) return null;
        var rate = SNAP.stakedSOL / SNAP.supply;
        var epochsPerYear = (365.25 * 86400) / ((v.slotsInEpoch || 432000) * 0.4);
        return (rku * rate / v.stakeSOL) * v.leaderSlots * epochsPerYear;
      }
      function setTxt(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
      function renderNumbers() {
        var rate = SNAP.stakedSOL / SNAP.supply;
        var price = rkuPriceUSD(rate);
        var tvlLive = (SNAP.solUSD && SNAP.stakedSOL) ? SNAP.stakedSOL * SNAP.solUSD : SNAP.tvlUSD;
        setTxt("figStaked", fmtInt(Math.round(SNAP.stakedSOL)));
        setTxt("statTvl", fmtUSD(tvlLive));
        setTxt("statHolders", fmtInt(SNAP.holders));
        setTxt("statSupply", fmtInt(SNAP.supply));
        setTxt("statApy", nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(SNAP.apy) + "%");
        setTxt("statRate", nf({ minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(rate));
        setTxt("statPrice", "$" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(price));
        var ps = document.getElementById("statPriceSub");
        if (ps) {
          var base = dict().statPriceSub || "";
          ps.textContent = SNAP.solUSD ? base + " · SOL $" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(SNAP.solUSD) : base;
        }
        var last = TVL[TVL.length - 1][1];
        var v30 = TVL[TVL.length - 31][1];
        var v7 = TVL[TVL.length - 8][1];
        setTxt("chg30", fmtPct((last / v30 - 1) * 100));
        setTxt("chg7", fmtPct((last / v7 - 1) * 100));
        setTxt("athNowVal", fmtUSDM(tvlLive));
        var pct = tvlLive / SNAP.athUSD * 100;
        setTxt("athPct", nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(pct) + "%");
        setTxt("athHighVal", fmtUSDM(SNAP.athUSD) + " · " + fmtDate(SNAP.athISO || "2026-09-26"));
        var athFillEl = document.getElementById("athFill");
        if (athFillEl) athFillEl.style.width = pct.toFixed(1) + "%";
        renderScore();
        renderDashboard();
      }

      function renderChart() {
        if (!document.getElementById("chartBox")) return;
        var data = chartRange === "30" ? TVL.slice(TVL.length - 31) : TVL;
        var W = 720, H = 250, padL = 6, padR = 6, padT = 26, padB = 26;
        var iw = W - padL - padR, ih = H - padT - padB;
        var min = Math.min.apply(null, data.map(function (d) { return d[1]; }));
        var max = Math.max.apply(null, data.map(function (d) { return d[1]; }));
        var span = (max - min) * 1.12 || 1;
        min = min - (max - min) * 0.06;
        function X(i) { return padL + (i / (data.length - 1)) * iw; }
        function Y(v) { return padT + (1 - (v - min) / span) * ih; }
        var line = "", area = "";
        data.forEach(function (d, i) {
          var x = X(i).toFixed(1), y = Y(d[1]).toFixed(1);
          line += (i === 0 ? "M" : "L") + x + "," + y + " ";
        });
        area = line + "L" + X(data.length - 1).toFixed(1) + "," + (padT + ih) + " L" + X(0).toFixed(1) + "," + (padT + ih) + " Z";
        var athIdx = 0;
        data.forEach(function (d, i) { if (d[1] === max) athIdx = i; });
        var lastV = data[data.length - 1][1];
        var svg =
          '<svg viewBox="0 0 ' + W + " " + H + '" role="presentation" aria-hidden="true">' +
          '<line x1="' + padL + '" y1="' + Y(max).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + Y(max).toFixed(1) + '" stroke="var(--ink-35)" stroke-width="1" stroke-dasharray="4 4"/>' +
          '<text class="chart-axis" x="' + padL + '" y="' + (Y(max) - 7).toFixed(1) + '">' + fmtUSDM(max) + "</text>" +
          '<text class="chart-axis" x="' + (W - padR) + '" y="' + (Y(max) - 7).toFixed(1) + '" text-anchor="end">' + fmtDate(data[athIdx][0]) + "</text>" +
          '<path d="' + area + '" fill="var(--chart-fill)"/>' +
          '<path d="' + line + '" fill="none" stroke="var(--chart)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="' + X(data.length - 1).toFixed(1) + '" cy="' + Y(lastV).toFixed(1) + '" r="3.5" fill="var(--chart)"/>' +
          '<text class="chart-axis" x="' + padL + '" y="' + (H - 6) + '">' + fmtDate(data[0][0]) + "</text>" +
          '<text class="chart-axis" x="' + (W - padR) + '" y="' + (H - 6) + '" text-anchor="end">' + fmtDate(data[data.length - 1][0]) + " · " + fmtUSDM(lastV) + "</text>" +
          '<text class="chart-axis" x="' + padL + '" y="' + (Y(min + (max - min) * 0.06) + 14).toFixed(1) + '">' + fmtUSDM(Math.min.apply(null, data.map(function (d) { return d[1]; }))) + "</text>" +
          "</svg>";
        var box = document.getElementById("chartBox");
        box.innerHTML = svg;
        box.setAttribute("aria-label", dict().chartAria);
      }

      function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
      }

      /* The token name is always written $rkuSOL — never let CSS
         text-transform uppercase it. setTkText wraps each occurrence
         in a span that opts out of uppercase; tkUpper uppercases a
         string for canvas while preserving the token's case. */
      function setTkText(el, text) {
        if (typeof text !== "string" || text.indexOf("$rkuSOL") === -1) { el.textContent = text; return; }
        while (el.firstChild) el.removeChild(el.firstChild);
        text.split("$rkuSOL").forEach(function (part, i) {
          if (i > 0) { var s = document.createElement("span"); s.className = "tk"; s.textContent = "$rkuSOL"; el.appendChild(s); }
          if (part) el.appendChild(document.createTextNode(part));
        });
      }
      function tkUpper(text) {
        return String(text).split("$rkuSOL").map(function (p) { return p.toUpperCase(); }).join("$rkuSOL");
      }

      function applyLang(lang) {
        curLang = I18N[lang] ? lang : "en";
        var d = dict();
        document.documentElement.lang = curLang;
        document.documentElement.dir = ["ar","ur","fa","ps","he"].includes(curLang) ? "rtl" : "ltr";
        var els = document.querySelectorAll("[data-i18n]");
        for (var i = 0; i < els.length; i++) {
          var k = els[i].getAttribute("data-i18n");
          if (d[k]) setTkText(els[i], d[k]);
        }
        updateBadges();
        renderNumbers();
        renderChart();
        applyWalletLang();
        lbRefresh();
        if (dashLbView) { drawDashTiers(); drawDashTop(); }
        if (document.getElementById("loopCap")) updateLoopCalc();
      }

      var langSelEl = document.getElementById("langSel");
      if (langSelEl) langSelEl.addEventListener("change", function () { applyLang(this.value); });

      /* Theme toggle: defaults to the visitor's system scheme; the
         button pins dark or light and the choice is remembered on
         this device only. */
      (function () {
        var root = document.documentElement;
        try {
          var saved = localStorage.getItem("rku-theme");
          if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
        } catch (e) { /* storage unavailable — follow the system */ }
        var btn = document.getElementById("themeBtn");
        if (btn) btn.addEventListener("click", function () {
          var cur = root.getAttribute("data-theme");
          if (!cur) cur = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
          var next = cur === "dark" ? "light" : "dark";
          root.setAttribute("data-theme", next);
          try { localStorage.setItem("rku-theme", next); } catch (e) { /* ignore */ }
        });
      })();
      var btn30El = document.getElementById("btn30");
      if (btn30El) btn30El.addEventListener("click", function () {
        chartRange = "30";
        this.setAttribute("aria-pressed", "true");
        document.getElementById("btnAll").setAttribute("aria-pressed", "false");
        renderChart();
      });
      var btnAllEl = document.getElementById("btnAll");
      if (btnAllEl) btnAllEl.addEventListener("click", function () {
        chartRange = "all";
        this.setAttribute("aria-pressed", "true");
        document.getElementById("btn30").setAttribute("aria-pressed", "false");
        renderChart();
      });
      /* ——— Wallet lookup ———
         Reads a wallet's $rkuSOL token accounts and SOL balance live from
         public Solana RPC endpoints, in the visitor's browser, at the
         moment they ask. Nothing is stored or sent anywhere else.
         Raiku publishes no official points, so the points cell says so
         instead of inventing a number. Values use the snapshot rate. */
      var RKU_MINT = "rkubjTrZYioRSeXwDnhwGQzvW3qkcin72JSxUt3WMVp";
      var RPC_ENDPOINTS = [
        "/.netlify/functions/rpc",
        "https://api.mainnet-beta.solana.com",
        "https://solana.api.onfinality.io/public",
        "https://solana-rpc.publicnode.com",
        "https://solana-mainnet.g.alchemy.com/v2/demo"
      ];
      var WI18N = {
        en: { walletTitle:"Check a wallet", walletTag:"Solana · On-chain lookup",
          walletIntro:"Paste any Solana wallet address — or a .sol name — to read its $rkuSOL position straight from the chain: total tokens held, the SOL those tokens represent, and the wallet's share of the total supply. Balances are fetched live from a public Solana RPC the moment you check.",
          walletLabel:"Solana wallet address or .sol name", walletPlaceholder:"Paste a Solana address or .sol name…", xLabel:"X username (optional)", xPlaceholder:"@username", watchTitle:"Watchlist", checkBtn:"Check wallet", checking:"Reading the chain…",
          resRku:"$rkuSOL held", resSol:"SOL balance", resStake:"Stake value", resUsd:"Value", resShare:"Share of supply", resPoints:"Holder points", resSpl:"SPL tokens held", resLast:"Last active", resYield:"Est. annual yield", yieldSub:"Estimate at the snapshot APY above, on the SOL value staked.", resBorrow:"Borrow power (75% LTV)", borrowSub:"Estimate: position value × 75% max LTV, before any market's own limits.",
          pointsNone:"None published — Raiku runs no official points programme, so no points balance exists on-chain.",
          invalidAddr:"That doesn't look like a valid Solana address. Please check it and try again.",
          invalidSol:"That .sol name could not be resolved. Please check it and try again.",
          lookupFail:"The lookup failed — the public Solana RPC did not answer. Please try again in a moment.",
          checkedAt:"Checked", viewExplorer:"View on Solscan" },
        id: { walletTitle:"Cek dompet", walletTag:"Solana · Pencarian on-chain",
          walletIntro:"Tempel alamat dompet Solana mana pun — atau nama .sol — untuk membaca posisi $rkuSOL-nya langsung dari chain: total token yang dipegang, berapa SOL yang diwakili token itu, dan porsi dompet tersebut dari total suplai. Saldo diambil live dari RPC publik Solana saat kamu mengecek.",
          walletLabel:"Alamat dompet Solana atau nama .sol", walletPlaceholder:"Tempel alamat Solana atau nama .sol…", xLabel:"Username X (opsional)", xPlaceholder:"@username", watchTitle:"Daftar pantau", checkBtn:"Cek dompet", checking:"Membaca chain…",
          resRku:"$rkuSOL yang dipegang", resSol:"Saldo SOL", resStake:"Nilai stake", resUsd:"Nilai", resShare:"Porsi dari suplai", resPoints:"Poin holder", resSpl:"Token SPL dipegang", resLast:"Aktivitas terakhir", resYield:"Estimasi yield tahunan", yieldSub:"Perkiraan pada APY snapshot di atas, dari nilai SOL yang di-stake.", resBorrow:"Daya pinjam (LTV 75%)", borrowSub:"Perkiraan: nilai posisi × LTV maksimum 75%, sebelum batas tiap pasar.",
          pointsNone:"Tidak ada yang diterbitkan — Raiku tidak menjalankan program poin resmi, jadi tidak ada saldo poin di chain.",
          invalidAddr:"Alamat itu sepertinya bukan alamat Solana yang valid. Periksa lagi lalu coba kembali.",
          invalidSol:"Nama .sol itu tidak bisa ditemukan. Periksa lagi lalu coba kembali.",
          lookupFail:"Pencarian gagal — RPC publik Solana tidak menjawab. Coba lagi sebentar lagi.",
          checkedAt:"Dicek", viewExplorer:"Lihat di Solscan" },
        hi: { walletTitle:"वॉलेट जांचें", walletTag:"Solana · ऑन-चेन खोज",
          walletIntro:"किसी भी Solana वॉलेट पते को चिपकाकर उसकी $rkuSOL स्थिति सीधे चेन से पढ़ें: कुल रखे गए टोकन, वे टोकन कितने SOL दर्शाते हैं, और कुल आपूर्ति में वॉलेट की हिस्सेदारी। जब आप जांचते हैं तो बैलेंस सार्वजनिक Solana RPC से लाइव लाए जाते हैं.",
          walletLabel:"Solana वॉलेट पता", walletPlaceholder:"Solana पता चिपकाएँ…", checkBtn:"वॉलेट जांचें", checking:"चेन पढ़ा जा रहा है…",
          resRku:"रखा गया $rkuSOL", resSol:"SOL बैलेंस", resStake:"स्टेक मूल्य", resUsd:"मूल्य", resShare:"आपूर्ति में हिस्सा", resPoints:"होल्डर पॉइंट्स",
          pointsNone:"कोई प्रकाशित नहीं — Raiku कोई आधिकारिक पॉइंट्स कार्यक्रम नहीं चलाता, इसलिए चेन पर कोई पॉइंट्स बैलेंस मौजूद नहीं है।",
          invalidAddr:"यह मान्य Solana पता नहीं लगता। कृपया जांचकर फिर प्रयास करें।",
          lookupFail:"खोज विफल — सार्वजनिक Solana RPC ने जवाब नहीं दिया। कृपया थोड़ी देर बाद फिर प्रयास करें।",
          checkedAt:"जांचा गया", viewExplorer:"Solscan पर देखें" },
        zh: { walletTitle:"查询钱包", walletTag:"Solana · 链上查询",
          walletIntro:"粘贴任意 Solana 钱包地址，即可直接从链上读取它的 $rkuSOL 持仓：持有的代币总量、这些代币代表的 SOL 数量，以及该钱包占总供应量的份额。查询时余额会从公共 Solana RPC 实时获取.",
          walletLabel:"Solana 钱包地址", walletPlaceholder:"粘贴 Solana 地址…", checkBtn:"查询钱包", checking:"正在读取链上数据…",
          resRku:"持有的 $rkuSOL", resSol:"SOL 余额", resStake:"质押价值", resUsd:"价值", resShare:"占供应量份额", resPoints:"持有人积分",
          pointsNone:"无官方发布——Raiku 没有官方积分计划，因此链上不存在积分余额。",
          invalidAddr:"这似乎不是有效的 Solana 地址。请检查后重试。",
          lookupFail:"查询失败——公共 Solana RPC 没有响应。请稍后重试。",
          checkedAt:"查询时间", viewExplorer:"在 Solscan 查看" },
        th: { walletTitle:"ตรวจสอบวอลเล็ต", walletTag:"Solana · ค้นหาบนเชน",
          walletIntro:"วางที่อยู่วอลเล็ต Solana ใดก็ได้เพื่ออ่านสถานะ $rkuSOL จากเชนโดยตรง: จำนวนโทเคนทั้งหมดที่ถือ, โทเคนเหล่านั้นแทน SOL เท่าใด และสัดส่วนของวอลเล็ตจากอุปทานทั้งหมด ยอดคงเหลือจะถูกดึงสดจาก Solana RPC สาธารณะเมื่อคุณตรวจสอบ.",
          walletLabel:"ที่อยู่วอลเล็ต Solana", walletPlaceholder:"วางที่อยู่ Solana…", checkBtn:"ตรวจสอบวอลเล็ต", checking:"กำลังอ่านเชน…",
          resRku:"$rkuSOL ที่ถือ", resSol:"ยอดคงเหลือ SOL", resStake:"มูลค่าสเตก", resUsd:"มูลค่า", resShare:"สัดส่วนของอุปทาน", resPoints:"คะแนนผู้ถือ",
          pointsNone:"ไม่มีการเผยแพร่ — Raiku ไม่มีโปรแกรมคะแนนอย่างเป็นทางการ จึงไม่มีคะแนนคงเหลือบนเชน",
          invalidAddr:"ที่อยู่นี้ดูไม่เหมือนที่อยู่ Solana ที่ถูกต้อง โปรดตรวจสอบและลองอีกครั้ง",
          lookupFail:"การค้นหาล้มเหลว — Solana RPC สาธารณะไม่ตอบสนอง โปรดลองอีกครั้งในอีกสักครู่",
          checkedAt:"ตรวจสอบเมื่อ", viewExplorer:"ดูบน Solscan" },
        vi: { walletTitle:"Kiểm tra ví", walletTag:"Solana · Tra cứu on-chain",
          walletIntro:"Dán bất kỳ địa chỉ ví Solana nào để đọc vị thế $rkuSOL của nó trực tiếp từ chain: tổng token đang nắm giữ, số SOL mà các token đó đại diện, và tỷ trọng của ví trong tổng nguồn cung. Số dư được lấy trực tiếp từ Solana RPC công khai ngay khi bạn kiểm tra.",
          walletLabel:"Địa chỉ ví Solana", walletPlaceholder:"Dán địa chỉ Solana…", checkBtn:"Kiểm tra ví", checking:"Đang đọc chain…",
          resRku:"$rkuSOL đang giữ", resSol:"Số dư SOL", resStake:"Giá trị stake", resUsd:"Giá trị", resShare:"Tỷ trọng nguồn cung", resPoints:"Điểm holder",
          pointsNone:"Không có công bố — Raiku không có chương trình điểm chính thức, nên không tồn tại số dư điểm on-chain.",
          invalidAddr:"Địa chỉ này có vẻ không phải địa chỉ Solana hợp lệ. Vui lòng kiểm tra và thử lại.",
          lookupFail:"Tra cứu thất bại — Solana RPC công khai không phản hồi. Vui lòng thử lại sau ít phút.",
          checkedAt:"Đã kiểm tra", viewExplorer:"Xem trên Solscan" },
        ru: { walletTitle:"Проверить кошелёк", walletTag:"Solana · Поиск в блокчейне",
          walletIntro:"Вставьте любой адрес кошелька Solana, чтобы прочитать его позицию $rkuSOL прямо из блокчейна: всего удерживаемых токенов, сколько SOL эти токены представляют, и долю кошелька в общем предложении. Балансы запрашиваются вживую из публичного Solana RPC в момент проверки.",
          walletLabel:"Адрес кошелька Solana", walletPlaceholder:"Вставьте адрес Solana…", checkBtn:"Проверить кошелёк", checking:"Читаем блокчейн…",
          resRku:"Удерживается $rkuSOL", resSol:"Баланс SOL", resStake:"Стоимость стейка", resUsd:"Стоимость", resShare:"Доля предложения", resPoints:"Баллы держателя",
          pointsNone:"Не опубликовано — у Raiku нет официальной программы баллов, поэтому баланса баллов в блокчейне не существует.",
          invalidAddr:"Похоже, это не действительный адрес Solana. Проверьте его и попробуйте снова.",
          lookupFail:"Поиск не удался — публичный Solana RPC не ответил. Попробуйте ещё раз через минуту.",
          checkedAt:"Проверено", viewExplorer:"Смотреть на Solscan" },
        sw: { walletTitle:"Kagua pochi", walletTag:"Solana · Utafutaji wa on-chain",
          walletIntro:"Bandika anwani yoyote ya pochi ya Solana kusoma nafasi yake ya $rkuSOL moja kwa moja kutoka kwenye chain: jumla ya tokeni zinazoshikiliwa, SOL ngapi tokeni hizo zinawakilisha, na sehemu ya pochi hiyo katika ugavi wote. Salio huchukuliwa moja kwa moja kutoka Solana RPC ya umma unapokagua.",
          walletLabel:"Anwani ya pochi ya Solana", walletPlaceholder:"Bandika anwani ya Solana…", checkBtn:"Kagua pochi", checking:"Inasoma chain…",
          resRku:"$rkuSOL iliyoshikiliwa", resSol:"Salio la SOL", resStake:"Thamani ya staking", resUsd:"Thamani", resShare:"Sehemu ya ugavi", resPoints:"Pointi za mholdi",
          pointsNone:"Hakuna iliyochapishwa — Raiku haina programu rasmi ya pointi, kwa hivyo hakuna salio la pointi kwenye chain.",
          invalidAddr:"Hiyo haionekani kama anwani sahihi ya Solana. Tafadhali ikague na ujaribu tena.",
          lookupFail:"Utafutaji umeshindwa — Solana RPC ya umma haikujibu. Tafadhali jaribu tena baada ya muda mfupi.",
          checkedAt:"Imekaguliwa", viewExplorer:"Tazama kwenye Solscan" },
        ha: { walletTitle:"Duba wallet", walletTag:"Solana · Bincike a kan chain",
          walletIntro:"Manna kowace adireshin wallet na Solana don karanta matsayinsa na $rkuSOL kai tsaye daga chain: jimillar token da yake riƙe, SOL nawa waɗannan token ke wakilta, da kasonsa a duk wadata. Ana ɗauko ma'auni kai tsaye daga Solana RPC na jama'a lokacin da ka duba.",
          walletLabel:"Adireshin wallet na Solana", walletPlaceholder:"Manna adireshin Solana…", checkBtn:"Duba wallet", checking:"Ana karanta chain…",
          resRku:"$rkuSOL da aka riƙe", resSol:"Ma'aunin SOL", resStake:"Darajar staking", resUsd:"Daraja", resShare:"Kason wadata", resPoints:"Maki na mai riƙewa",
          pointsNone:"Babu wanda aka wallafa — Raiku ba ta da shirin maki na hukuma, don haka babu ma'aunin maki a kan chain.",
          invalidAddr:"Wannan ba ya kama adireshin Solana mai inganci. Don Allah a duba a sake gwadawa.",
          lookupFail:"Binciken ya gaza — Solana RPC na jama'a bai amsa ba. Don Allah a sake gwadawa bayan ɗan lokaci.",
          checkedAt:"An duba", viewExplorer:"Duba a Solscan" },
        yo: { walletTitle:"Ṣàyẹ̀wò wallet", walletTag:"Solana · Ìwádìí on-chain",
          walletIntro:"Lẹ̀ẹ́ adirẹsi wallet Solana èyíkéyìí síbí láti ka ipò $rkuSOL rẹ̀ taara láti chain: àpapọ̀ token tí ó dì mú, SOL mélòó ni àwọn token náà dúró fún, àti ìpín wallet náà nínú gbogbo ìpèsè. A ń mú àwọn ìwọ̀n wá láàyè láti Solana RPC gbogbo ènìyàn nígbà tí o bá ṣàyẹ̀wò.",
          walletLabel:"Adirẹsi wallet Solana", walletPlaceholder:"Lẹ̀ẹ́ adirẹsi Solana…", checkBtn:"Ṣàyẹ̀wò wallet", checking:"Ń ka chain…",
          resRku:"$rkuSOL tí a dì mú", resSol:"Ìwọ̀n SOL", resStake:"Iye staking", resUsd:"Iye", resShare:"Ìpín ìpèsè", resPoints:"Àwọn àmì olùní",
          pointsNone:"Kò sí èyí tí a tẹ̀ jáde — Raiku kò ní ètò àmì tìjọba, nítorí náà kò sí ìwọ̀n àmì lórí chain.",
          invalidAddr:"Èyí kò dà bí adirẹsi Solana tí ó tọ́. Jọ̀wọ́ ṣàyẹ̀wò rẹ̀ kí o sì gbìyànjú lẹ́ẹ̀kan sí i.",
          lookupFail:"Ìwádìí náà kùnà — Solana RPC gbogbo ènìyàn kò dáhùn. Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kan sí i ní ìṣẹ́jú díẹ̀.",
          checkedAt:"A ṣàyẹ̀wò", viewExplorer:"Wo ó lórí Solscan" },
        am: { walletTitle:"ዋሌት ይፈትሹ", walletTag:"Solana · On-chain ፍለጋ",
          walletIntro:"የ$rkuSOL አቋሙን በቀጥታ ከchain ለማንበብ ማንኛውንም የSolana ዋሌት አድራሻ ይለጥፉ፦ ጠቅላላ የተያዙ ቶከኖች፣ እነዚያ ቶከኖች ስንት SOL እንደሚወክሉ እና የዋሌቱ ድርሻ ከጠቅላላ አቅርቦት። ሚዛኖች ስትፈትሹ ከሕዝብ Solana RPC በቀጥታ ይመጣሉ።",
          walletLabel:"የSolana ዋሌት አድራሻ", walletPlaceholder:"የSolana አድራሻ ይለጥፉ…", checkBtn:"ዋሌት ይፈትሹ", checking:"Chain እየተነበበ ነው…",
          resRku:"የተያዘ $rkuSOL", resSol:"የSOL ሚዛን", resStake:"የStaking እሴት", resUsd:"እሴት", resShare:"የአቅርቦት ድርሻ", resPoints:"የያዢ ነጥቦች",
          pointsNone:"የታተመ የለም — Raiku ኦፊሴላዊ የነጥብ ፕሮግራም የለውም፣ ስለዚህ በchain ላይ የነጥብ ሚዛን የለም።",
          invalidAddr:"ይህ ትክክለኛ የSolana አድራሻ አይመስልም። እባክዎ ይፈትሹ እና እንደገና ይሞክሩ።",
          lookupFail:"ፍለጋው አልተሳካም — የሕዝብ Solana RPC አልመለሰም። እባክዎ ከጥቂት ጊዜ በኋላ እንደገና ይሞክሩ።",
          checkedAt:"ተፈትሿል", viewExplorer:"በSolscan ይመልከቱ" },
        zu: { walletTitle:"Hlola i-wallet", walletTag:"Solana · Ukusesha okuku-chain",
          walletIntro:"Namathisela noma yiliphi ikheli le-wallet ye-Solana ukuze ufunde isikhundla sayo se-$rkuSOL ngqo ku-chain: isamba samathokheni aphethwe, ukuthi lawo mathokheni amele i-SOL engakanani, nesabelo se-wallet ekunikezweni okuphelele. Amabhalansi alethwa bukhoma ku-Solana RPC yomphakathi ngesikhathi uhlola.",
          walletLabel:"Ikheli le-wallet ye-Solana", walletPlaceholder:"Namathisela ikheli le-Solana…", checkBtn:"Hlola i-wallet", checking:"Ifunda i-chain…",
          resRku:"I-$rkuSOL ephethwe", resSol:"Ibhalansi ye-SOL", resStake:"Inani le-staking", resUsd:"Inani", resShare:"Isabelo sokunikezwa", resPoints:"Amaphuzu omnikazi",
          pointsNone:"Akukho okushicilelwe — i-Raiku ayinalo uhlelo lwamaphuzu olusemthethweni, ngakho alikho ibhalansi lamaphuzu ku-chain.",
          invalidAddr:"Lokho akubukeki njengekheli le-Solana elivumelekile. Sicela ulihlole bese uzama futhi.",
          lookupFail:"Ukusesha kuhlulekile — i-Solana RPC yomphakathi ayiphendulanga. Sicela uzame futhi emzuzwini.",
          checkedAt:"Kuhlolelwe", viewExplorer:"Buka ku-Solscan" },
        es: {
          walletTitle:"Consultar una billetera",
          walletTag:"Solana · Consulta on-chain",
          walletIntro:"Pega cualquier dirección de billetera de Solana para leer su posición en $rkuSOL directamente desde la cadena: total de tokens, el SOL que representan y la parte del suministro total. Los saldos se obtienen en vivo desde un RPC público de Solana en el momento de la consulta.",
          walletLabel:"Dirección de billetera de Solana",
          walletPlaceholder:"Pega una dirección de Solana…",
          checkBtn:"Consultar billetera",
          checking:"Leyendo la cadena…",
          resRku:"$rkuSOL en cartera",
          resSol:"Saldo SOL",
          resStake:"Valor en staking",
          resUsd:"Valor",
          resShare:"Parte del suministro",
          resPoints:"Puntos de holder",
          pointsNone:"Ninguno publicado — Raiku no tiene programa oficial de puntos, así que no existe saldo de puntos on-chain.",
          invalidAddr:"Eso no parece una dirección de Solana válida. Revísala e inténtalo de nuevo.",
          lookupFail:"La consulta falló — el RPC público de Solana no respondió. Inténtalo de nuevo en un momento.",
          checkedAt:"Consultado",
          viewExplorer:"Ver en Solscan"
        },
        ar: {
          walletTitle:"فحص محفظة",
          walletTag:"Solana · بحث على السلسلة",
          walletIntro:"الصق أي عنوان محفظة Solana لقراءة موقعه في $rkuSOL مباشرة من السلسلة: إجمالي الرموز المحتجزة، وSOL الذي تمثله تلك الرموز، وحصة المحفظة من إجمالي العرض.",
          walletLabel:"عنوان محفظة Solana",
          walletPlaceholder:"الصق عنوان Solana…",
          checkBtn:"فحص المحفظة",
          checking:"جارٍ قراءة السلسلة…",
          resRku:"$rkuSOL المحتجز",
          resSol:"رصيد SOL",
          resStake:"قيمة الستيك",
          resUsd:"القيمة",
          resShare:"حصة العرض",
          resPoints:"نقاط الحامل",
          pointsNone:"لا شيء منشور — لا تدير Raiku برنامج نقاط رسمياً، لذا لا يوجد رصيد نقاط على السلسلة.",
          invalidAddr:"لا يبدو هذا عنوان Solana صالحاً. يرجى التحقق والمحاولة مرة أخرى.",
          lookupFail:"فشل البحث — لم يرد RPC العام لـ Solana. يرجى المحاولة مرة أخرى بعد لحظة.",
          checkedAt:"تم الفحص",
          viewExplorer:"عرض على Solscan"
        },
        fr: {
          walletTitle:"Vérifier un portefeuille",
          walletTag:"Solana · Recherche on-chain",
          walletIntro:"Collez n'importe quelle adresse de portefeuille Solana pour lire sa position $rkuSOL directement depuis la chaîne : total de jetons détenus, le SOL qu'ils représentent et la part du portefeuille dans l'offre totale. Les soldes sont récupérés en direct depuis un RPC public Solana au moment de la vérification.",
          walletLabel:"Adresse du portefeuille Solana",
          walletPlaceholder:"Collez une adresse Solana…",
          checkBtn:"Vérifier le portefeuille",
          checking:"Lecture de la chaîne…",
          resRku:"$rkuSOL détenus",
          resSol:"Solde SOL",
          resStake:"Valeur en staking",
          resUsd:"Valeur",
          resShare:"Part de l'offre",
          resPoints:"Points de détenteur",
          pointsNone:"Aucun publié — Raiku n'a aucun programme officiel de points, donc aucun solde de points n'existe on-chain.",
          invalidAddr:"Cela ne ressemble pas à une adresse Solana valide. Veuillez vérifier et réessayer.",
          lookupFail:"La recherche a échoué — le RPC public Solana n'a pas répondu. Veuillez réessayer dans un instant.",
          checkedAt:"Vérifié",
          viewExplorer:"Voir sur Solscan"
        },
        bn: {
          walletTitle:"ওয়ালেট যাচাই করুন",
          walletTag:"Solana · অন-চেইন লুকআপ",
          walletIntro:"যেকোনো Solana ওয়ালেট ঠিকানা পেস্ট করে সরাসরি চেইন থেকে এর $rkuSOL অবস্থান পড়ুন: মোট ধরে রাখা টোকেন, সেই টোকেনগুলো যে SOL প্রতিনিধিত্ব করে, এবং মোট সরবরাহে ওয়ালেটের অংশ। যাচাইয়ের মুহূর্তে পাবলিক Solana RPC থেকে লাইভ ব্যালেন্স আনা হয়.",
          walletLabel:"Solana ওয়ালেট ঠিকানা",
          walletPlaceholder:"Solana ঠিকানা পেস্ট করুন…",
          checkBtn:"ওয়ালেট যাচাই করুন",
          checking:"চেইন পড়া হচ্ছে…",
          resRku:"ধরে রাখা $rkuSOL",
          resSol:"SOL ব্যালেন্স",
          resStake:"স্টেক মূল্য",
          resUsd:"মূল্য",
          resShare:"সরবরাহের অংশ",
          resPoints:"হোল্ডার পয়েন্ট",
          pointsNone:"কিছুই প্রকাশিত নয় — Raiku কোনো অফিসিয়াল পয়েন্ট প্রোগ্রাম চালায় না, তাই অন-চেইনে কোনো পয়েন্ট ব্যালেন্স নেই।",
          invalidAddr:"এটি বৈধ Solana ঠিকানা বলে মনে হচ্ছে না। অনুগ্রহ করে যাচাই করে আবার চেষ্টা করুন।",
          lookupFail:"লুকআপ ব্যর্থ হয়েছে — পাবলিক Solana RPC উত্তর দেয়নি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।",
          checkedAt:"যাচাই করা হয়েছে",
          viewExplorer:"Solscan-এ দেখুন"
        },
        pt: {
          walletTitle:"Verificar uma carteira",
          walletTag:"Solana · Consulta on-chain",
          walletIntro:"Cole qualquer endereço de carteira Solana para ler sua posição em $rkuSOL direto da cadeia: total de tokens detidos, o SOL que esses tokens representam e a participação da carteira na oferta total. Os saldos são buscados ao vivo de um RPC público da Solana no momento da verificação.",
          walletLabel:"Endereço da carteira Solana",
          walletPlaceholder:"Cole um endereço Solana…",
          checkBtn:"Verificar carteira",
          checking:"Lendo a cadeia…",
          resRku:"$rkuSOL detido",
          resSol:"Saldo SOL",
          resStake:"Valor em staking",
          resUsd:"Valor",
          resShare:"Participação na oferta",
          resPoints:"Pontos de holder",
          pointsNone:"Nada publicado — a Raiku não tem programa oficial de pontos, então não existe saldo de pontos on-chain.",
          invalidAddr:"Isso não parece um endereço Solana válido. Verifique e tente novamente.",
          lookupFail:"A consulta falhou — o RPC público da Solana não respondeu. Tente novamente em instantes.",
          checkedAt:"Verificado",
          viewExplorer:"Ver no Solscan"
        },
        ur: {
          walletTitle:"والیٹ چیک کریں",
          walletTag:"Solana · آن چین تلاش",
          walletIntro:"کسی بھی Solana والیٹ کا پتہ چسپاں کریں تاکہ اس کی $rkuSOL پوزیشن براہ راست چین سے پڑھی جا سکے: کل رکھے گئے ٹوکنز، وہ SOL جس کی یہ ٹوکنز نمائندگی کرتے ہیں، اور کل سپلائی میں والیٹ کا حصہ۔ بیلنس چیک کے لمحے عوامی Solana RPC سے لائیو لیے جاتے ہیں۔",
          walletLabel:"Solana والیٹ پتہ",
          walletPlaceholder:"Solana پتہ چسپاں کریں…",
          checkBtn:"والیٹ چیک کریں",
          checking:"چین پڑھی جا رہی ہے…",
          resRku:"رکھا گیا $rkuSOL",
          resSol:"SOL بیلنس",
          resStake:"اسٹیک قدر",
          resUsd:"قدر",
          resShare:"سپلائی کا حصہ",
          resPoints:"ہولڈر پوائنٹس",
          pointsNone:"کچھ شائع نہیں — Raiku کوئی سرکاری پوائنٹس پروگرام نہیں چلاتا، لہٰذا آن چین کوئی پوائنٹس بیلنس موجود نہیں۔",
          invalidAddr:"یہ درست Solana پتہ نہیں لگتا۔ براہ کرم چیک کر کے دوبارہ کوشش کریں۔",
          lookupFail:"تلاش ناکام — عوامی Solana RPC نے جواب نہیں دیا۔ براہ کرم کچھ دیر بعد دوبارہ کوشش کریں۔",
          checkedAt:"چیک کیا گیا",
          viewExplorer:"Solscan پر دیکھیں"
        },
        de: {
          walletTitle:"Wallet prüfen",
          walletTag:"Solana · On-Chain-Abfrage",
          walletIntro:"Fügen Sie eine beliebige Solana-Wallet-Adresse ein, um ihre $rkuSOL-Position direkt aus der Kette zu lesen: insgesamt gehaltene Token, der SOL, den diese Token repräsentieren, und der Anteil der Wallet am Gesamtangebot. Salden werden im Moment der Prüfung live von einem öffentlichen Solana-RPC abgerufen.",
          walletLabel:"Solana-Wallet-Adresse",
          walletPlaceholder:"Solana-Adresse einfügen…",
          checkBtn:"Wallet prüfen",
          checking:"Kette wird gelesen…",
          resRku:"$rkuSOL gehalten",
          resSol:"SOL-Saldo",
          resStake:"Stake-Wert",
          resUsd:"Wert",
          resShare:"Anteil am Angebot",
          resPoints:"Halter-Punkte",
          pointsNone:"Keine veröffentlicht — Raiku betreibt kein offizielles Punkteprogramm, daher existiert kein Punktesaldo on-chain.",
          invalidAddr:"Das sieht nicht nach einer gültigen Solana-Adresse aus. Bitte prüfen und erneut versuchen.",
          lookupFail:"Die Abfrage ist fehlgeschlagen — der öffentliche Solana-RPC hat nicht geantwortet. Bitte versuchen Sie es gleich noch einmal.",
          checkedAt:"Geprüft",
          viewExplorer:"Auf Solscan ansehen"
        },
        ja: {
          walletTitle:"ウォレットを確認",
          walletTag:"Solana · オンチェーン検索",
          walletIntro:"Solanaウォレットのアドレスを貼り付けると、その$rkuSOLポジションをチェーンから直接読み取ります。保有トークン総量、それらが表すSOL、総供給量に対するウォレットの割合です。残高は確認の瞬間に公開Solana RPCからライブで取得され。",
          walletLabel:"Solanaウォレットアドレス",
          walletPlaceholder:"Solanaアドレスを貼り付け…",
          checkBtn:"ウォレットを確認",
          checking:"チェーンを読み取り中…",
          resRku:"保有$rkuSOL",
          resSol:"SOL残高",
          resStake:"ステーク価値",
          resUsd:"価値",
          resShare:"供給量の割合",
          resPoints:"ホルダーポイント",
          pointsNone:"公表されていません — Raikuは公式ポイントプログラムを実施していないため、オンチェーンにポイント残高は存在しません。",
          invalidAddr:"有効なSolanaアドレスではないようです。確認してもう一度お試しください。",
          lookupFail:"検索に失敗しました — 公開Solana RPCが応答しませんでした。しばらくしてからもう一度お試しください。",
          checkedAt:"確認済み",
          viewExplorer:"Solscanで見る"
        },
        tr: {
          walletTitle:"Cüzdan kontrol et",
          walletTag:"Solana · Zincir üstü sorgu",
          walletIntro:"Herhangi bir Solana cüzdan adresini yapıştırarak $rkuSOL pozisyonunu doğrudan zincirden okuyun: tutulan toplam token, bu tokenların temsil ettiği SOL ve cüzdanın toplam arzdaki payı. Bakiyeler kontrol anında herkese açık bir Solana RPC'sinden canlı alınır.",
          walletLabel:"Solana cüzdan adresi",
          walletPlaceholder:"Solana adresi yapıştırın…",
          checkBtn:"Cüzdanı kontrol et",
          checking:"Zincir okunuyor…",
          resRku:"Tutulan $rkuSOL",
          resSol:"SOL bakiyesi",
          resStake:"Stake değeri",
          resUsd:"Değer",
          resShare:"Arz payı",
          resPoints:"Sahip puanları",
          pointsNone:"Yayınlanan yok — Raiku resmi bir puan programı yürütmüyor, bu yüzden zincir üstünde puan bakiyesi yok.",
          invalidAddr:"Bu geçerli bir Solana adresine benzemiyor. Lütfen kontrol edip tekrar deneyin.",
          lookupFail:"Sorgu başarısız — herkese açık Solana RPC yanıt vermedi. Lütfen birazdan tekrar deneyin.",
          checkedAt:"Kontrol edildi",
          viewExplorer:"Solscan'da görüntüle"
        },
        ko: {
          walletTitle:"지갑 확인",
          walletTag:"Solana · 온체인 조회",
          walletIntro:"Solana 지갑 주소를 붙여넣으면 $rkuSOL 포지션을 체인에서 직접 읽습니다. 보유 토큰 총량, 그 토큰이 나타내는 SOL, 전체 공급량에서 지갑의 비중입니다.",
          walletLabel:"Solana 지갑 주소",
          walletPlaceholder:"Solana 주소 붙여넣기…",
          checkBtn:"지갑 확인",
          checking:"체인을 읽는 중…",
          resRku:"보유 $rkuSOL",
          resSol:"SOL 잔고",
          resStake:"스테이크 가치",
          resUsd:"가치",
          resShare:"공급 비중",
          resPoints:"홀더 포인트",
          pointsNone:"공개된 것이 없습니다 — Raiku는 공식 포인트 프로그램을 운영하지 않으므로 온체인에 포인트 잔고가 없습니다.",
          invalidAddr:"유효한 Solana 주소로 보이지 않습니다. 확인 후 다시 시도하세요.",
          lookupFail:"조회에 실패했습니다 — 공개 Solana RPC가 응답하지 않았습니다. 잠시 후 다시 시도하세요.",
          checkedAt:"확인됨",
          viewExplorer:"Solscan에서 보기"
        },
        it: {
          walletTitle:"Controlla un portafoglio",
          walletTag:"Solana · Ricerca on-chain",
          walletIntro:"Incolla qualsiasi indirizzo di portafoglio Solana per leggere la sua posizione $rkuSOL direttamente dalla catena: token totali detenuti, il SOL che quei token rappresentano e la quota del portafoglio sull'offerta totale. I saldi vengono recuperati live da un RPC pubblico Solana al momento del controllo.",
          walletLabel:"Indirizzo portafoglio Solana",
          walletPlaceholder:"Incolla un indirizzo Solana…",
          checkBtn:"Controlla portafoglio",
          checking:"Lettura della catena…",
          resRku:"$rkuSOL detenuti",
          resSol:"Saldo SOL",
          resStake:"Valore in staking",
          resUsd:"Valore",
          resShare:"Quota dell'offerta",
          resPoints:"Punti detentore",
          pointsNone:"Nessuno pubblicato — Raiku non ha un programma punti ufficiale, quindi non esiste alcun saldo punti on-chain.",
          invalidAddr:"Non sembra un indirizzo Solana valido. Controlla e riprova.",
          lookupFail:"Ricerca fallita — l'RPC pubblico Solana non ha risposto. Riprova tra un momento.",
          checkedAt:"Controllato",
          viewExplorer:"Vedi su Solscan"
        },
        fil: {
          walletTitle:"I-check ang wallet",
          walletTag:"Solana · On-chain na paghahanap",
          walletIntro:"I-paste ang anumang Solana wallet address para basahin ang posisyon nito sa $rkuSOL diretso mula sa chain: kabuuang token na hawak, ang SOL na kinakatawan ng mga token na iyon, at ang bahagi ng wallet sa kabuuang supply. Ang mga balanse ay kinukuha nang live mula sa pampublikong Solana RPC sa sandaling i-check mo.",
          walletLabel:"Solana wallet address",
          walletPlaceholder:"I-paste ang Solana address…",
          checkBtn:"I-check ang wallet",
          checking:"Binabasa ang chain…",
          resRku:"Hawak na $rkuSOL",
          resSol:"Balanse ng SOL",
          resStake:"Halaga ng stake",
          resUsd:"Halaga",
          resShare:"Bahagi ng supply",
          resPoints:"Mga puntos ng holder",
          pointsNone:"Walang inilathala — walang opisyal na programa ng puntos ang Raiku, kaya walang balanse ng puntos on-chain.",
          invalidAddr:"Hindi ito mukhang wastong Solana address. Pakisuri at subukang muli.",
          lookupFail:"Nabigo ang paghahanap — hindi sumagot ang pampublikong Solana RPC. Pakisubukang muli sa ilang sandali.",
          checkedAt:"Na-check",
          viewExplorer:"Tingnan sa Solscan"
        },
        ms: {
          walletTitle:"Semak dompet anda",
          walletTag:"Solana · Carian on-chain",
          walletIntro:"Tampal mana-mana alamat dompet Solana untuk membaca kedudukan $rkuSOL-nya terus dari rantaian: jumlah token yang dipegang, SOL yang diwakili token itu, dan bahagian dompet tersebut daripada jumlah bekalan. Baki diambil secara langsung dari RPC awam Solana sebaik sahaja anda menyemak.",
          walletLabel:"Alamat dompet Solana",
          walletPlaceholder:"Tampal alamat Solana…",
          checkBtn:"Semak dompet",
          checking:"Membaca rantaian…",
          resRku:"$rkuSOL dipegang",
          resSol:"Baki SOL",
          resStake:"Nilai stake",
          resUsd:"Nilai",
          resShare:"Bahagian bekalan",
          resPoints:"Mata",
          pointsNone:"Tiada yang diterbitkan — Raiku tidak menjalankan program mata rasmi, jadi tiada baki mata wujud on-chain.",
          invalidAddr:"Itu tidak kelihatan seperti alamat Solana yang sah. Sila semak dan cuba lagi.",
          lookupFail:"Carian gagal — RPC awam Solana tidak menjawab. Sila cuba lagi sebentar lagi.",
          checkedAt:"Disemak",
          viewExplorer:"Lihat di Solscan",
        },
        jv: {
          walletTitle:"Priksa dompetmu",
          walletTag:"Solana · Golekan on-chain",
          walletIntro:"Tempel alamat dompet Solana apa wae kanggo maca posisi $rkuSOL-e langsung saka chain: total token sing dicekel, SOL sing diwakili token kuwi, lan porsi dompet kuwi saka total suplai. Saldo dijupuk langsung saka RPC publik Solana nalika sampeyan mriksa.",
          walletLabel:"Alamat dompet Solana",
          walletPlaceholder:"Tempel alamat Solana…",
          checkBtn:"Priksa dompet",
          checking:"Maca chain…",
          resRku:"$rkuSOL sing dicekel",
          resSol:"Saldo SOL",
          resStake:"Nilai stake",
          resUsd:"Nilai",
          resShare:"Porsi saka suplai",
          resPoints:"Poin",
          pointsNone:"Ora ana sing diterbitake — Raiku ora nglakokake program poin resmi, dadi ora ana saldo poin on-chain.",
          invalidAddr:"Kuwi ora katon kaya alamat Solana sing valid. Mangga priksa maneh banjur coba maneh.",
          lookupFail:"Golekan gagal — RPC publik Solana ora mangsuli. Mangga coba maneh sedhela maneh.",
          checkedAt:"Dipriksa",
          viewExplorer:"Deleng ing Solscan",
        },
        su: {
          walletTitle:"Pariksa dompét anjeun",
          walletTag:"Solana · Panéangan on-chain",
          walletIntro:"Témpélkeun alamat dompét Solana naon waé pikeun maca posisi $rkuSOL-na langsung ti chain: total token anu dicekel, SOL anu diwakilan ku token éta, jeung porsi dompét éta tina total suplai. Saldo dicokot langsung ti RPC publik Solana nalika anjeun mariksa.",
          walletLabel:"Alamat dompét Solana",
          walletPlaceholder:"Témpélkeun alamat Solana…",
          checkBtn:"Pariksa dompét",
          checking:"Maca chain…",
          resRku:"$rkuSOL anu dicekel",
          resSol:"Saldo SOL",
          resStake:"Nilai stake",
          resUsd:"Nilai",
          resShare:"Porsi tina suplai",
          resPoints:"Poin",
          pointsNone:"Teu aya anu diterbitkeun — Raiku henteu ngajalankeun program poin resmi, jadi teu aya saldo poin on-chain.",
          invalidAddr:"Éta henteu katingali sapertos alamat Solana anu valid. Mangga parios deui teras cobian deui.",
          lookupFail:"Panéangan gagal — RPC publik Solana henteu ngawalon. Mangga cobian deui sakeudeung deui.",
          checkedAt:"Dipariksa",
          viewExplorer:"Tingali di Solscan",
        },
        pa: {
          walletTitle:"ਆਪਣਾ ਵਾਲਿਟ ਜਾਂਚੋ",
          walletTag:"Solana · ਆਨ-ਚੇਨ ਖੋਜ",
          walletIntro:"ਕਿਸੇ ਵੀ Solana ਵਾਲਿਟ ਪਤੇ ਨੂੰ ਚਿਪਕਾ ਕੇ ਉਸ ਦੀ $rkuSOL ਸਥਿਤੀ ਸਿੱਧੇ ਚੇਨ ਤੋਂ ਪੜ੍ਹੋ: ਕੁੱਲ ਰੱਖੇ ਗਏ ਟੋਕਨ, ਉਹ ਟੋਕਨ ਕਿੰਨੇ SOL ਦਰਸਾਉਂਦੇ ਹਨ, ਅਤੇ ਕੁੱਲ ਸਪਲਾਈ ਵਿੱਚ ਵਾਲਿਟ ਦਾ ਹਿੱਸਾ। ਜਦੋਂ ਤੁਸੀਂ ਜਾਂਚਦੇ ਹੋ ਤਾਂ ਬੈਲੇਂਸ ਜਨਤਕ Solana RPC ਤੋਂ ਲਾਈਵ ਲਿਆ ਜਾਂਦਾ ਹੈ.",
          walletLabel:"Solana ਵਾਲਿਟ ਪਤਾ",
          walletPlaceholder:"Solana ਪਤਾ ਚਿਪਕਾਓ…",
          checkBtn:"ਵਾਲਿਟ ਜਾਂਚੋ",
          checking:"ਚੇਨ ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ…",
          resRku:"ਰੱਖਿਆ ਗਿਆ $rkuSOL",
          resSol:"SOL ਬੈਲੇਂਸ",
          resStake:"ਸਟੇਕ ਮੁੱਲ",
          resUsd:"ਮੁੱਲ",
          resShare:"ਸਪਲਾਈ ਵਿੱਚ ਹਿੱਸਾ",
          resPoints:"ਪੁਆਇੰਟ",
          pointsNone:"ਕੋਈ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ — Raiku ਕੋਈ ਅਧਿਕਾਰਤ ਪੁਆਇੰਟਸ ਪ੍ਰੋਗਰਾਮ ਨਹੀਂ ਚਲਾਉਂਦਾ, ਇਸ ਲਈ ਚੇਨ 'ਤੇ ਕੋਈ ਪੁਆਇੰਟਸ ਬੈਲੇਂਸ ਮੌਜੂਦ ਨਹੀਂ ਹੈ।",
          invalidAddr:"ਇਹ ਮਾਨਯੋਗ Solana ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ। ਕਿਰਪਾ ਕਰਕੇ ਜਾਂਚ ਕੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
          lookupFail:"ਖੋਜ ਅਸਫਲ — ਜਨਤਕ Solana RPC ਨੇ ਜਵਾਬ ਨਹੀਂ ਦਿੱਤਾ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
          checkedAt:"ਜਾਂਚਿਆ",
          viewExplorer:"Solscan 'ਤੇ ਵੇਖੋ",
        },
        fa: {
          walletTitle:"کیف پول خود را بررسی کنید",
          walletTag:"Solana · جستجوی روی زنجیره",
          walletIntro:"هر آدرس کیف پول Solana را بچسبانید تا موقعیت $rkuSOL آن را مستقیم از زنجیره بخوانید: مجموع توکن‌های نگهداری‌شده، SOL که آن توکن‌ها نشان می‌دهند و سهم کیف پول از کل عرضه.",
          walletLabel:"نشانی کیف پول Solana",
          walletPlaceholder:"یک آدرس Solana بچسبانید…",
          checkBtn:"بررسی کیف پول",
          checking:"در حال خواندن زنجیره…",
          resRku:"$rkuSOL نگهداری‌شده",
          resSol:"موجودی SOL",
          resStake:"ارزش استیک",
          resUsd:"ارزش",
          resShare:"سهم از عرضه",
          resPoints:"امتیاز",
          pointsNone:"چیزی منتشر نشده است — Raiku هیچ برنامه امتیاز رسمی‌ای ندارد، پس هیچ موجودی امتیازی روی زنجیره وجود ندارد.",
          invalidAddr:"این شبیه یک آدرس معتبر Solana نیست. لطفاً بررسی کنید و دوباره تلاش کنید.",
          lookupFail:"جستجو ناموفق بود — RPC عمومی Solana پاسخ نداد. لطفاً کمی بعد دوباره تلاش کنید.",
          checkedAt:"بررسی‌شده",
          viewExplorer:"مشاهده در Solscan",
        },
        ps: {
          walletTitle:"خپله بټوه وګورئ",
          walletTag:"Solana · په زنځیر کې لټون",
          walletIntro:"د هر Solana بټوې پته ونښلوئ ترڅو د هغې $rkuSOL حالت مستقیم له زنځیر څخه ولولئ: ټول ساتل شوي ټوکنونه، هغه SOL چې هغه ټوکنونه یې ښيي، او په ټول عرضه کې د بټوې ونډه.",
          walletLabel:"د Solana بټوې پته",
          walletPlaceholder:"د Solana پته ونښلوئ…",
          checkBtn:"بټوه وګورئ",
          checking:"زنځیر لوستل کیږي…",
          resRku:"ساتل شوی $rkuSOL",
          resSol:"د SOL بیلانس",
          resStake:"د سټیک ارزښت",
          resUsd:"ارزښت",
          resShare:"په عرضه کې ونډه",
          resPoints:"نمرې",
          pointsNone:"هیڅ نه دی خپور شوی — Raiku هیڅ رسمي پواینټ پروګرام نه چلوي، نو په زنځیر کې هیڅ پواینټ بیلانس نشته.",
          invalidAddr:"دا د یوې باوري Solana پته په څیر نه ښکاري. مهرباني وکړئ وګورئ او بیا هڅه وکړئ.",
          lookupFail:"لټون ناکام شو — عامه Solana RPC ځواب ورنه کړ. مهرباني وکړئ لږ وروسته بیا هڅه وکړئ.",
          checkedAt:"وکتل شو",
          viewExplorer:"په Solscan کې وګورئ",
        },
        uk: {
          walletTitle:"Перевірте свій гаманець",
          walletTag:"Solana · Пошук у мережі",
          walletIntro:"Вставте будь-яку адресу гаманця Solana, щоб прочитати його позицію $rkuSOL просто з мережі: загальну кількість токенів, скільки SOL вони становлять і частку гаманця в загальній пропозиції. Баланси завантажуються в реальному часі з публічного RPC Solana в момент перевірки.",
          walletLabel:"Адреса гаманця Solana",
          walletPlaceholder:"Вставте адресу Solana…",
          checkBtn:"Перевірити гаманець",
          checking:"Читання мережі…",
          resRku:"$rkuSOL на гаманці",
          resSol:"Баланс SOL",
          resStake:"Вартість стейку",
          resUsd:"Вартість",
          resShare:"Частка пропозиції",
          resPoints:"Бали",
          pointsNone:"Нічого не опубліковано — Raiku не веде офіційної програми балів, тож балансу балів у мережі не існує.",
          invalidAddr:"Це не схоже на дійсну адресу Solana. Перевірте і спробуйте ще раз.",
          lookupFail:"Пошук не вдався — публічний RPC Solana не відповів. Спробуйте ще раз за хвилину.",
          checkedAt:"Перевірено",
          viewExplorer:"Дивитися на Solscan",
        },
        pl: {
          walletTitle:"Sprawdź swój portfel",
          walletTag:"Solana · Wyszukiwanie on-chain",
          walletIntro:"Wklej dowolny adres portfela Solana, aby odczytać jego pozycję $rkuSOL prosto z łańcucha: łączną liczbę tokenów, ile SOL one reprezentują oraz udział portfela w całkowitej podaży. Salda są pobierane na żywo z publicznego RPC Solana w momencie sprawdzenia.",
          walletLabel:"Adres portfela Solana",
          walletPlaceholder:"Wklej adres Solana…",
          checkBtn:"Sprawdź portfel",
          checking:"Odczyt łańcucha…",
          resRku:"Posiadane $rkuSOL",
          resSol:"Saldo SOL",
          resStake:"Wartość stake'u",
          resUsd:"Wartość",
          resShare:"Udział w podaży",
          resPoints:"Punkty",
          pointsNone:"Nic nie opublikowano — Raiku nie prowadzi oficjalnego programu punktów, więc w łańcuchu nie istnieje saldo punktów.",
          invalidAddr:"To nie wygląda na prawidłowy adres Solana. Sprawdź i spróbuj ponownie.",
          lookupFail:"Wyszukiwanie nie powiodło się — publiczne RPC Solana nie odpowiedziało. Spróbuj ponownie za chwilę.",
          checkedAt:"Sprawdzono",
          viewExplorer:"Zobacz na Solscan",
        },
        nl: {
          walletTitle:"Controleer je wallet",
          walletTag:"Solana · On-chain opzoeking",
          walletIntro:"Plak een Solana-walletadres om de $rkuSOL-positie direct uit de keten te lezen: het totale aantal tokens, hoeveel SOL die tokens vertegenwoordigen en het aandeel van de wallet in het totale aanbod. Saldi worden live opgehaald van een openbare Solana-RPC op het moment dat je controleert.",
          walletLabel:"Solana-walletadres",
          walletPlaceholder:"Plak een Solana-adres…",
          checkBtn:"Wallet controleren",
          checking:"Keten lezen…",
          resRku:"$rkuSOL in bezit",
          resSol:"SOL-saldo",
          resStake:"Stakewaarde",
          resUsd:"Waarde",
          resShare:"Aandeel in aanbod",
          resPoints:"Punten",
          pointsNone:"Niets gepubliceerd — Raiku heeft geen officieel puntenprogramma, dus er bestaat geen puntensaldo on-chain.",
          invalidAddr:"Dat lijkt geen geldig Solana-adres. Controleer het en probeer het opnieuw.",
          lookupFail:"De opzoeking is mislukt — de openbare Solana-RPC antwoordde niet. Probeer het zo opnieuw.",
          checkedAt:"Gecontroleerd",
          viewExplorer:"Bekijk op Solscan",
        },
        ta: {
          walletTitle:"உங்கள் வாலெட்டைச் சரிபார்க்கவும்",
          walletTag:"Solana · ஆன்-செயின் தேடல்",
          walletIntro:"எந்த Solana வாலட் முகவரியையும் ஒட்டி, அதன் $rkuSOL நிலையை நேரடியாக செயினிலிருந்து படிக்கவும்: மொத்த டோக்கன்கள், அவை குறிக்கும் SOL, மற்றும் மொத்த விநியோகத்தில் வாலட்டின் பங்கு. நீங்கள் சரிபார்க்கும் தருணத்தில் பேலன்ஸ்கள் பொது Solana RPC இலிருந்து நேரடியாக பெறப்படும்.",
          walletLabel:"Solana வாலெட் முகவரி",
          walletPlaceholder:"Solana முகவரியை ஒட்டவும்…",
          checkBtn:"வாலெட்டைச் சரிபார்",
          checking:"செயினைப் படிக்கிறது…",
          resRku:"வைத்திருக்கும் $rkuSOL",
          resSol:"SOL பேலன்ஸ்",
          resStake:"ஸ்டேக் மதிப்பு",
          resUsd:"மதிப்பு",
          resShare:"விநியோகத்தில் பங்கு",
          resPoints:"புள்ளிகள்",
          pointsNone:"எதுவும் வெளியிடப்படவில்லை — Raiku அதிகாரப்பூர்வ புள்ளிகள் திட்டத்தை நடத்தவில்லை, எனவே செயினில் புள்ளிகள் பேலன்ஸ் இல்லை.",
          invalidAddr:"இது சரியான Solana முகவரி போல் தெரியவில்லை. சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
          lookupFail:"தேடல் தோல்வியடைந்தது — பொது Solana RPC பதிலளிக்கவில்லை. சிறிது நேரத்தில் மீண்டும் முயற்சிக்கவும்.",
          checkedAt:"சரிபார்க்கப்பட்டது",
          viewExplorer:"Solscan-இல் பார்",
        },
        te: {
          walletTitle:"మీ వాలెట్‌ను తనిఖీ చేయండి",
          walletTag:"Solana · ఆన్-చైన్ శోధన",
          walletIntro:"ఏదైనా Solana వాలెట్ చిరునామాను అతికించి, దాని $rkuSOL స్థానాన్ని నేరుగా చైన్ నుండి చదవండి: మొత్తం టోకెన్లు, అవి సూచించే SOL, మరియు మొత్తం సరఫరాలో వాలెట్ వాటా. మీరు తనిఖీ చేసే క్షణంలో బ్యాలెన్సులు పబ్లిక్ Solana RPC నుండి ప్రత్యక్షంగా తెచ్చుకోబడతాయి.",
          walletLabel:"Solana వాలెట్ చిరునామా",
          walletPlaceholder:"Solana చిరునామాను అతికించండి…",
          checkBtn:"వాలెట్‌ను తనిఖీ చేయండి",
          checking:"చైన్ చదువుతోంది…",
          resRku:"ఉంచిన $rkuSOL",
          resSol:"SOL బ్యాలెన్స్",
          resStake:"స్టేక్ విలువ",
          resUsd:"విలువ",
          resShare:"సరఫరాలో వాటా",
          resPoints:"పాయింట్లు",
          pointsNone:"ఏదీ ప్రచురించబడలేదు — Raiku అధికారిక పాయింట్ల కార్యక్రమాన్ని నడపదు, కాబట్టి చైన్‌లో పాయింట్ల బ్యాలెన్స్ లేదు.",
          invalidAddr:"ఇది చెల్లుబాటు అయ్యే Solana చిరునామాలా కనిపించడం లేదు. తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
          lookupFail:"శోధన విఫలమైంది — పబ్లిక్ Solana RPC సమాధానం ఇవ్వలేదు. కొద్దిసేపట్లో మళ్లీ ప్రయత్నించండి.",
          checkedAt:"తనిఖీ చేయబడింది",
          viewExplorer:"Solscan లో చూడండి",
        },
        mr: {
          walletTitle:"तुमचे वॉलेट तपासा",
          walletTag:"Solana · ऑन-चेन शोध",
          walletIntro:"कोणताही Solana वॉलेट पत्ता चिकटवून त्याची $rkuSOL स्थिती थेट चेनवरून वाचा: एकूण टोकन, ते दर्शवणारे SOL आणि एकूण पुरवठ्यातील वॉलेटचा वाटा. तुम्ही तपासता त्या क्षणी बॅलन्स सार्वजनिक Solana RPC वरून थेट आणले जातात.",
          walletLabel:"Solana वॉलेट पत्ता",
          walletPlaceholder:"Solana पत्ता चिकटवा…",
          checkBtn:"वॉलेट तपासा",
          checking:"चेन वाचत आहे…",
          resRku:"ठेवलेले $rkuSOL",
          resSol:"SOL बॅलन्स",
          resStake:"स्टेक मूल्य",
          resUsd:"मूल्य",
          resShare:"पुरवठ्यातील वाटा",
          resPoints:"पॉइंट",
          pointsNone:"काहीही प्रकाशित नाही — Raiku अधिकृत पॉइंट्स कार्यक्रम चालवत नाही, त्यामुळे चेनवर पॉइंट्स बॅलन्स अस्तित्वात नाही.",
          invalidAddr:"हे वैध Solana पत्ता वाटत नाही. तपासून पुन्हा प्रयत्न करा.",
          lookupFail:"शोध अयशस्वी — सार्वजनिक Solana RPC ने उत्तर दिले नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.",
          checkedAt:"तपासले",
          viewExplorer:"Solscan वर पहा",
        },
        gu: {
          walletTitle:"તમારું વૉલેટ તપાસો",
          walletTag:"Solana · ઓન-ચેન શોધ",
          walletIntro:"કોઈપણ Solana વૉલેટ સરનામું ચોંટાડીને તેની $rkuSOL સ્થિતિ સીધી ચેન પરથી વાંચો: કુલ ટોકન, તે દર્શાવતું SOL અને કુલ પુરવઠામાં વૉલેટનો હિસ્સો. તમે તપાસો તે ક્ષણે બેલેન્સ જાહેર Solana RPC પરથી લાઇવ લાવવામાં આવે છે.",
          walletLabel:"Solana વૉલેટ સરનામું",
          walletPlaceholder:"Solana સરનામું ચોંટાડો…",
          checkBtn:"વૉલેટ તપાસો",
          checking:"ચેન વાંચી રહ્યું છે…",
          resRku:"રાખેલ $rkuSOL",
          resSol:"SOL બેલેન્સ",
          resStake:"સ્ટેક મૂલ્ય",
          resUsd:"મૂલ્ય",
          resShare:"પુરવઠામાં હિસ્સો",
          resPoints:"પૉઇન્ટ",
          pointsNone:"કંઈ પ્રકાશિત નથી — Raiku કોઈ સત્તાવાર પોઇન્ટ્સ કાર્યક્રમ ચલાવતું નથી, તેથી ચેન પર પોઇન્ટ્સ બેલેન્સ અસ્તિત્વમાં નથી.",
          invalidAddr:"આ માન્ય Solana સરનામું લાગતું નથી. તપાસીને ફરી પ્રયાસ કરો.",
          lookupFail:"શોધ નિષ્ફળ — જાહેર Solana RPC એ જવાબ આપ્યો નહીં. થોડી વારમાં ફરી પ્રયાસ કરો.",
          checkedAt:"તપાસ્યું",
          viewExplorer:"Solscan પર જુઓ",
        },
        kn: {
          walletTitle:"ನಿಮ್ಮ ವಾಲೆಟ್ ಪರಿಶೀಲಿಸಿ",
          walletTag:"Solana · ಆನ್-ಚೈನ್ ಹುಡುಕಾಟ",
          walletIntro:"ಯಾವುದೇ Solana ವಾಲೆಟ್ ವಿಳಾಸವನ್ನು ಅಂಟಿಸಿ ಅದರ $rkuSOL ಸ್ಥಾನವನ್ನು ನೇರವಾಗಿ ಚೈನ್‌ನಿಂದ ಓದಿ: ಒಟ್ಟು ಟೋಕನ್‌ಗಳು, ಅವು ಪ್ರತಿನಿಧಿಸುವ SOL ಮತ್ತು ಒಟ್ಟು ಪೂರೈಕೆಯಲ್ಲಿ ವಾಲೆಟ್‌ನ ಪಾಲು. ನೀವು ಪರಿಶೀಲಿಸುವ ಕ್ಷಣದಲ್ಲಿ ಬ್ಯಾಲೆನ್ಸ್‌ಗಳನ್ನು ಸಾರ್ವಜನಿಕ Solana RPC ನಿಂದ ಲೈವ್ ತರಲಾಗುತ್ತದೆ.",
          walletLabel:"Solana ವಾಲೆಟ್ ವಿಳಾಸ",
          walletPlaceholder:"Solana ವಿಳಾಸವನ್ನು ಅಂಟಿಸಿ…",
          checkBtn:"ವಾಲೆಟ್ ಪರಿಶೀಲಿಸಿ",
          checking:"ಚೈನ್ ಓದುತ್ತಿದೆ…",
          resRku:"ಹಿಡಿದಿರುವ $rkuSOL",
          resSol:"SOL ಬ್ಯಾಲೆನ್ಸ್",
          resStake:"ಸ್ಟೇಕ್ ಮೌಲ್ಯ",
          resUsd:"ಮೌಲ್ಯ",
          resShare:"ಪೂರೈಕೆಯಲ್ಲಿ ಪಾಲು",
          resPoints:"ಪಾಯಿಂಟ್‌ಗಳು",
          pointsNone:"ಏನೂ ಪ್ರಕಟವಾಗಿಲ್ಲ — Raiku ಅಧಿಕೃತ ಪಾಯಿಂಟ್‌ಗಳ ಕಾರ್ಯಕ್ರಮವನ್ನು ನಡೆಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಚೈನ್‌ನಲ್ಲಿ ಪಾಯಿಂಟ್‌ಗಳ ಬ್ಯಾಲೆನ್ಸ್ ಇಲ್ಲ.",
          invalidAddr:"ಇದು ಮಾನ್ಯ Solana ವಿಳಾಸದಂತೆ ಕಾಣುತ್ತಿಲ್ಲ. ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
          lookupFail:"ಹುಡುಕಾಟ ವಿಫಲವಾಗಿದೆ — ಸಾರ್ವಜನಿಕ Solana RPC ಉತ್ತರಿಸಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
          checkedAt:"ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
          viewExplorer:"Solscan ನಲ್ಲಿ ನೋಡಿ",
        },
        ml: {
          walletTitle:"നിങ്ങളുടെ വാലറ്റ് പരിശോധിക്കുക",
          walletTag:"Solana · ഓൺ-ചെയിൻ തിരയൽ",
          walletIntro:"ഏതെങ്കിലും Solana വാലറ്റ് വിലാസം ഒട്ടിച്ച് അതിന്റെ $rkuSOL സ്ഥാനം നേരിട്ട് ചെയിനിൽ നിന്ന് വായിക്കുക: മൊത്തം ടോക്കണുകൾ, അവ പ്രതിനിധീകരിക്കുന്ന SOL, മൊത്തം വിതരണത്തിൽ വാലറ്റിന്റെ വിഹിതം. നിങ്ങൾ പരിശോധിക്കുന്ന നിമിഷം ബാലൻസുകൾ പൊതു Solana RPC യിൽ നിന്ന് ലൈവായി കൊണ്ടുവരുന്നു.",
          walletLabel:"Solana വാലറ്റ് വിലാസം",
          walletPlaceholder:"Solana വിലാസം ഒട്ടിക്കുക…",
          checkBtn:"വാലറ്റ് പരിശോധിക്കുക",
          checking:"ചെയിൻ വായിക്കുന്നു…",
          resRku:"കൈവശമുള്ള $rkuSOL",
          resSol:"SOL ബാലൻസ്",
          resStake:"സ്റ്റേക്ക് മൂല്യം",
          resUsd:"മൂല്യം",
          resShare:"വിതരണത്തിലെ വിഹിതം",
          resPoints:"പോയിന്റുകൾ",
          pointsNone:"ഒന്നും പ്രസിദ്ധീകരിച്ചിട്ടില്ല — Raiku ഔദ്യോഗിക പോയിന്റ്സ് പ്രോഗ്രാം നടത്തുന്നില്ല, അതിനാൽ ചെയിനിൽ പോയിന്റ്സ് ബാലൻസ് ഇല്ല.",
          invalidAddr:"ഇത് സാധുവായ Solana വിലാസമായി തോന്നുന്നില്ല. പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",
          lookupFail:"തിരയൽ പരാജയപ്പെട്ടു — പൊതു Solana RPC മറുപടി നൽകിയില്ല. കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
          checkedAt:"പരിശോധിച്ചു",
          viewExplorer:"Solscan-ൽ കാണുക",
        },
        he: {
          walletTitle:"בדקו את הארנק שלכם",
          walletTag:"Solana · חיפוש בשרשרת",
          walletIntro:"הדביקו כל כתובת ארנק Solana כדי לקרוא את פוזיציית ה-$rkuSOL שלו ישירות מהשרשרת: סך הטוקנים, כמה SOL הם מייצגים, וחלקו של הארנק בסך ההיצע. היתרות נטענות בשידור חי מ-RPC ציבורי של Solana ברגע הבדיקה.",
          walletLabel:"כתובת ארנק Solana",
          walletPlaceholder:"הדביקו כתובת Solana…",
          checkBtn:"בדיקת ארנק",
          checking:"קורא את השרשרת…",
          resRku:"$rkuSOL מוחזק",
          resSol:"יתרת SOL",
          resStake:"ערך הסטייק",
          resUsd:"ערך",
          resShare:"חלק מההיצע",
          resPoints:"נקודות",
          pointsNone:"שום דבר לא פורסם — ל-Raiku אין תוכנית נקודות רשמית, כך שאין יתרת נקודות בשרשרת.",
          invalidAddr:"זו לא נראית כמו כתובת Solana תקפה. בדקו ונסו שוב.",
          lookupFail:"החיפוש נכשל — ה-RPC הציבורי של Solana לא ענה. נסו שוב בעוד רגע.",
          checkedAt:"נבדק",
          viewExplorer:"צפייה ב-Solscan",
        },
        el: {
          walletTitle:"Ελέγξτε το πορτοφόλι σας",
          walletTag:"Solana · Αναζήτηση on-chain",
          walletIntro:"Επικολλήστε οποιαδήποτε διεύθυνση πορτοφολιού Solana για να διαβάσετε τη θέση $rkuSOL απευθείας από την αλυσίδα: τα συνολικά tokens, πόσα SOL αντιπροσωπεύουν και το μερίδιο του πορτοφολιού στη συνολική προσφορά.",
          walletLabel:"Διεύθυνση πορτοφολιού Solana",
          walletPlaceholder:"Επικολλήστε διεύθυνση Solana…",
          checkBtn:"Έλεγχος πορτοφολιού",
          checking:"Ανάγνωση αλυσίδας…",
          resRku:"$rkuSOL σε κατοχή",
          resSol:"Υπόλοιπο SOL",
          resStake:"Αξία stake",
          resUsd:"Αξία",
          resShare:"Μερίδιο προσφοράς",
          resPoints:"Πόντοι",
          pointsNone:"Τίποτα δημοσιευμένο — η Raiku δεν έχει επίσημο πρόγραμμα πόντων, οπότε δεν υπάρχει υπόλοιπο πόντων on-chain.",
          invalidAddr:"Αυτό δεν φαίνεται έγκυρη διεύθυνση Solana. Ελέγξτε και δοκιμάστε ξανά.",
          lookupFail:"Η αναζήτηση απέτυχε — το δημόσιο RPC της Solana δεν απάντησε. Δοκιμάστε ξανά σε λίγο.",
          checkedAt:"Ελέγχθηκε",
          viewExplorer:"Προβολή στο Solscan",
        },
        sv: {
          walletTitle:"Kontrollera din plånbok",
          walletTag:"Solana · On-chain-sökning",
          walletIntro:"Klistra in en Solana-plånboksadress för att läsa dess $rkuSOL-position direkt från kedjan: totala tokens, hur mycket SOL de representerar och plånbokens andel av det totala utbudet. Saldon hämtas live från en offentlig Solana-RPC i det ögonblick du kontrollerar.",
          walletLabel:"Solana-plånboksadress",
          walletPlaceholder:"Klistra in en Solana-adress…",
          checkBtn:"Kontrollera plånbok",
          checking:"Läser kedjan…",
          resRku:"$rkuSOL som innehas",
          resSol:"SOL-saldo",
          resStake:"Stakevärde",
          resUsd:"Värde",
          resShare:"Andel av utbudet",
          resPoints:"Poäng",
          pointsNone:"Inget publicerat — Raiku har inget officiellt poängprogram, så det finns inget poängsaldo on-chain.",
          invalidAddr:"Det ser inte ut som en giltig Solana-adress. Kontrollera och försök igen.",
          lookupFail:"Sökningen misslyckades — den offentliga Solana-RPC:n svarade inte. Försök igen om en stund.",
          checkedAt:"Kontrollerad",
          viewExplorer:"Visa på Solscan",
        },
        nb: {
          walletTitle:"Sjekk lommeboken din",
          walletTag:"Solana · On-chain-søk",
          walletIntro:"Lim inn en Solana-lommebokadresse for å lese $rkuSOL-posisjonen direkte fra kjeden: totale tokens, hvor mye SOL de representerer og lommebokens andel av det totale tilbudet. Saldoer hentes live fra en offentlig Solana-RPC i øyeblikket du sjekker.",
          walletLabel:"Solana-lommebokadresse",
          walletPlaceholder:"Lim inn en Solana-adresse…",
          checkBtn:"Sjekk lommebok",
          checking:"Leser kjeden…",
          resRku:"$rkuSOL i beholdning",
          resSol:"SOL-saldo",
          resStake:"Stakeverdi",
          resUsd:"Verdi",
          resShare:"Andel av tilbudet",
          resPoints:"Poeng",
          pointsNone:"Ingenting publisert — Raiku har ikke noe offisielt poengprogram, så det finnes ingen poengsaldo on-chain.",
          invalidAddr:"Det ser ikke ut som en gyldig Solana-adresse. Sjekk og prøv igjen.",
          lookupFail:"Søket mislyktes — den offentlige Solana-RPC-en svarte ikke. Prøv igjen om et øyeblikk.",
          checkedAt:"Sjekket",
          viewExplorer:"Se på Solscan",
        },
        da: {
          walletTitle:"Tjek din tegnebog",
          walletTag:"Solana · On-chain-opslag",
          walletIntro:"Indsæt en Solana-tegnebogsadresse for at læse dens $rkuSOL-position direkte fra kæden: samlede tokens, hvor meget SOL de repræsenterer, og tegnebogens andel af det samlede udbud. Saldi hentes live fra en offentlig Solana-RPC i det øjeblik, du tjekker.",
          walletLabel:"Solana-tegnebogsadresse",
          walletPlaceholder:"Indsæt en Solana-adresse…",
          checkBtn:"Tjek tegnebog",
          checking:"Læser kæden…",
          resRku:"$rkuSOL i beholdning",
          resSol:"SOL-saldo",
          resStake:"Stakeværdi",
          resUsd:"Værdi",
          resShare:"Andel af udbuddet",
          resPoints:"Point",
          pointsNone:"Intet offentliggjort — Raiku har intet officielt pointprogram, så der findes ingen pointsaldo on-chain.",
          invalidAddr:"Det ligner ikke en gyldig Solana-adresse. Tjek og prøv igen.",
          lookupFail:"Opslaget mislykkedes — den offentlige Solana-RPC svarede ikke. Prøv igen om et øjeblik.",
          checkedAt:"Tjekket",
          viewExplorer:"Se på Solscan",
        },
        fi: {
          walletTitle:"Tarkista lompakkosi",
          walletTag:"Solana · On-chain-haku",
          walletIntro:"Liitä mikä tahansa Solana-lompakko-osoite lukeaksesi sen $rkuSOL-aseman suoraan ketjusta: tokenien kokonaismäärä, kuinka paljon SOL ne edustavat ja lompakon osuus kokonaistarjonnasta. Saldot haetaan livenä julkisesta Solana-RPC:stä tarkistushetkellä.",
          walletLabel:"Solana-lompakon osoite",
          walletPlaceholder:"Liitä Solana-osoite…",
          checkBtn:"Tarkista lompakko",
          checking:"Luetaan ketjua…",
          resRku:"Hallussa oleva $rkuSOL",
          resSol:"SOL-saldo",
          resStake:"Stake-arvo",
          resUsd:"Arvo",
          resShare:"Osuus tarjonnasta",
          resPoints:"Pisteet",
          pointsNone:"Mitään ei ole julkaistu — Raikulla ei ole virallista pisteohjelmaa, joten ketjussa ei ole pistesaldoa.",
          invalidAddr:"Tuo ei näytä kelvolliselta Solana-osoitteelta. Tarkista ja yritä uudelleen.",
          lookupFail:"Haku epäonnistui — julkinen Solana-RPC ei vastannut. Yritä uudelleen hetken kuluttua.",
          checkedAt:"Tarkistettu",
          viewExplorer:"Katso Solscanissa",
        },
        cs: {
          walletTitle:"Zkontrolujte svou peněženku",
          walletTag:"Solana · Vyhledávání on-chain",
          walletIntro:"Vložte libovolnou adresu peněženky Solana a přečtěte její pozici $rkuSOL přímo z řetězce: celkový počet tokenů, kolik SOL představují a podíl peněženky na celkové nabídce. Zůstatky se načítají živě z veřejného RPC Solana v okamžiku kontroly.",
          walletLabel:"Adresa peněženky Solana",
          walletPlaceholder:"Vložte adresu Solana…",
          checkBtn:"Zkontrolovat peněženku",
          checking:"Čtení řetězce…",
          resRku:"Držené $rkuSOL",
          resSol:"Zůstatek SOL",
          resStake:"Hodnota stake",
          resUsd:"Hodnota",
          resShare:"Podíl na nabídce",
          resPoints:"Body",
          pointsNone:"Nic není zveřejněno — Raiku nemá oficiální bodový program, takže zůstatek bodů on-chain neexistuje.",
          invalidAddr:"To nevypadá jako platná adresa Solana. Zkontrolujte a zkuste to znovu.",
          lookupFail:"Vyhledávání selhalo — veřejné RPC Solana neodpovědělo. Zkuste to znovu za chvíli.",
          checkedAt:"Zkontrolováno",
          viewExplorer:"Zobrazit na Solscan",
        },
        ro: {
          walletTitle:"Verifică-ți portofelul",
          walletTag:"Solana · Căutare on-chain",
          walletIntro:"Lipiți orice adresă de portofel Solana pentru a-i citi poziția $rkuSOL direct din lanț: totalul tokenilor, cât SOL reprezintă și ponderea portofelului în oferta totală. Soldurile sunt preluate live dintr-un RPC public Solana în momentul verificării.",
          walletLabel:"Adresă portofel Solana",
          walletPlaceholder:"Lipiți o adresă Solana…",
          checkBtn:"Verifică portofelul",
          checking:"Se citește lanțul…",
          resRku:"$rkuSOL deținut",
          resSol:"Sold SOL",
          resStake:"Valoare stake",
          resUsd:"Valoare",
          resShare:"Pondere din ofertă",
          resPoints:"Puncte",
          pointsNone:"Nimic publicat — Raiku nu are un program oficial de puncte, așa că nu există sold de puncte on-chain.",
          invalidAddr:"Aceasta nu pare o adresă Solana validă. Verificați și încercați din nou.",
          lookupFail:"Căutarea a eșuat — RPC-ul public Solana nu a răspuns. Încercați din nou peste un moment.",
          checkedAt:"Verificat",
          viewExplorer:"Vezi pe Solscan",
        },
        hu: {
          walletTitle:"Ellenőrizd a tárcádat",
          walletTag:"Solana · On-chain keresés",
          walletIntro:"Illesszen be bármely Solana tárca címet, hogy közvetlenül a láncról olvassa le $rkuSOL pozícióját: az összes tokent, hogy mennyi SOL-t képviselnek, és a tárca részesedését a teljes kínálatból. Az egyenlegek élőben érkeznek egy nyilvános Solana RPC-ről az ellenőrzés pillanatában.",
          walletLabel:"Solana-tárca címe",
          walletPlaceholder:"Illesszen be egy Solana címet…",
          checkBtn:"Tárca ellenőrzése",
          checking:"Lánc olvasása…",
          resRku:"Birtokolt $rkuSOL",
          resSol:"SOL egyenleg",
          resStake:"Stake érték",
          resUsd:"Érték",
          resShare:"Részesedés a kínálatból",
          resPoints:"Pontok",
          pointsNone:"Semmi nincs közzétéve — a Raiku nem működtet hivatalos pontprogramot, így nincs pont-egyenleg on-chain.",
          invalidAddr:"Ez nem tűnik érvényes Solana címnek. Ellenőrizze és próbálja újra.",
          lookupFail:"A keresés sikertelen — a nyilvános Solana RPC nem válaszolt. Próbálja újra egy pillanat múlva.",
          checkedAt:"Ellenőrizve",
          viewExplorer:"Megtekintés Solscanen",
        },
        bg: {
          walletTitle:"Проверете портфейла си",
          walletTag:"Solana · Търсене on-chain",
          walletIntro:"Поставете всеки адрес на портфейл Solana, за да прочетете позицията му в $rkuSOL директно от веригата: общия брой токени, колко SOL представляват и дела на портфейла в общото предлагане. Балансите се извличат на живо от публичен RPC на Solana в момента на проверката.",
          walletLabel:"Адрес на портфейл Solana",
          walletPlaceholder:"Поставете адрес Solana…",
          checkBtn:"Провери портфейла",
          checking:"Четене на веригата…",
          resRku:"Притежаван $rkuSOL",
          resSol:"Баланс SOL",
          resStake:"Стойност на stake",
          resUsd:"Стойност",
          resShare:"Дял от предлагането",
          resPoints:"Точки",
          pointsNone:"Нищо не е публикувано — Raiku няма официална програма за точки, така че баланс на точки on-chain не съществува.",
          invalidAddr:"Това не изглежда като валиден адрес Solana. Проверете и опитайте отново.",
          lookupFail:"Търсенето неуспешно — публичният RPC на Solana не отговори. Опитайте отново след малко.",
          checkedAt:"Проверено",
          viewExplorer:"Виж в Solscan",
        },
        sr: {
          walletTitle:"Проверите свој новчаник",
          walletTag:"Solana · Претрага on-chain",
          walletIntro:"Налепите било коју адресу новчаника Solana да бисте прочитали његову позицију $rkuSOL директно из ланца: укупан број токена, колико SOL представљају и удео новчаника у укупној понуди. Салда се преузимају уживо са јавног RPC-а Solana у тренутку провере.",
          walletLabel:"Адреса новчаника Solana",
          walletPlaceholder:"Налепите адресу Solana…",
          checkBtn:"Провери новчаник",
          checking:"Читање ланца…",
          resRku:"Поседовани $rkuSOL",
          resSol:"Салдо SOL",
          resStake:"Вредност stake-а",
          resUsd:"Вредност",
          resShare:"Удео у понуди",
          resPoints:"Поени",
          pointsNone:"Ништа није објављено — Raiku нема званичан програм бодова, па салдо бодова on-chain не постоји.",
          invalidAddr:"Ово не изгледа као исправна адреса Solana. Проверите и покушајте поново.",
          lookupFail:"Претрага није успела — јавни RPC Solana није одговорио. Покушајте поново за тренутак.",
          checkedAt:"Проверено",
          viewExplorer:"Погледај на Solscan",
        },
        hr: {
          walletTitle:"Provjerite svoj novčanik",
          walletTag:"Solana · Pretraživanje on-chain",
          walletIntro:"Zalijepite bilo koju adresu novčanika Solana da biste pročitali njegovu poziciju $rkuSOL izravno iz lanca: ukupan broj tokena, koliko SOL predstavljaju i udio novčanika u ukupnoj ponudi. Salda se dohvaćaju uživo s javnog RPC-a Solana u trenutku provjere.",
          walletLabel:"Adresa novčanika Solana",
          walletPlaceholder:"Zalijepite adresu Solana…",
          checkBtn:"Provjeri novčanik",
          checking:"Čitanje lanca…",
          resRku:"Posjedovani $rkuSOL",
          resSol:"Saldo SOL",
          resStake:"Vrijednost stakea",
          resUsd:"Vrijednost",
          resShare:"Udio u ponudi",
          resPoints:"Bodovi",
          pointsNone:"Ništa nije objavljeno — Raiku nema službeni program bodova, pa saldo bodova on-chain ne postoji.",
          invalidAddr:"Ovo ne izgleda kao ispravna adresa Solana. Provjerite i pokušajte ponovno.",
          lookupFail:"Pretraživanje nije uspjelo — javni RPC Solana nije odgovorio. Pokušajte ponovno za trenutak.",
          checkedAt:"Provjereno",
          viewExplorer:"Pogledaj na Solscan",
        },
        my: {
          walletTitle:"သင့်ပိုက်ဆံအိတ်ကို စစ်ဆေးရန်",
          walletTag:"Solana · On-chain ရှာဖွေမှု",
          walletIntro:"Solana ပိုက်ဆံအိတ်လိပ်စာတစ်ခုခုကို ကူးထည့်ပြီး ၎င်း၏ $rkuSOL အနေအထားကို chain မှ တိုက်ရိုက်ဖတ်ပါ- စုစုပေါင်းတိုကင်များ၊ ၎င်းတို့ ကိုယ်စားပြုသည့် SOL ပမာဏနှင့် စုစုပေါင်းရောင်းအားတွင် ပိုက်ဆံအိတ်၏ အစုရှယ်ယာ။ သင်စစ်ဆေးသည့်အချိန်တွင် လက်ကျန်များကို အများပြည်သူ Solana RPC မှ တိုက်ရိုက်ရယူသည်.",
          walletLabel:"Solana ပိုက်ဆံအိတ် လိပ်စာ",
          walletPlaceholder:"Solana လိပ်စာကို ကူးထည့်ပါ…",
          checkBtn:"ပိုက်ဆံအိတ် စစ်ဆေးရန်",
          checking:"Chain ကို ဖတ်နေသည်…",
          resRku:"ကိုင်ဆောင်ထားသော $rkuSOL",
          resSol:"SOL လက်ကျန်",
          resStake:"Stake တန်ဖိုး",
          resUsd:"တန်ဖိုး",
          resShare:"ရောင်းအားတွင် အစုရှယ်ယာ",
          resPoints:"အမှတ်များ",
          pointsNone:"မည်သည့်အရာမှ ထုတ်ပြန်ထားခြင်းမရှိပါ — Raiku တွင် တရားဝင် points အစီအစဉ်မရှိပါ၊ ထို့ကြောင့် chain ပေါ်တွင် points လက်ကျန်မရှိပါ။",
          invalidAddr:"၎င်းသည် မှန်ကန်သော Solana လိပ်စာကဲ့သို့ မပေါ်ပါ။ စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။",
          lookupFail:"ရှာဖွေမှု မအောင်မြင်ပါ — အများပြည်သူ Solana RPC က မဖြေကြားပါ။ ခဏအကြာ ထပ်ကြိုးစားပါ။",
          checkedAt:"စစ်ဆေးပြီး",
          viewExplorer:"Solscan တွင် ကြည့်ရန်",
        },
        km: {
          walletTitle:"ពិនិត្យកាបូបរបស់អ្នក",
          walletTag:"Solana · ការស្វែងរក on-chain",
          walletIntro:"បិទភ្ជាប់អាសយដ្ឋានកាបូប Solana ណាមួយដើម្បីអានទីតាំង $rkuSOL របស់វាដោយផ្ទាល់ពីខ្សែសង្វាក់៖ ទូកិនសរុប ចំនួន SOL ដែលវាតំណាង និងចំណែករបស់កាបូបក្នុងការផ្គត់ផ្គង់សរុប។ សមតុល្យត្រូវបានទាញយកបន្តផ្ទាល់ពី RPC សាធារណៈរបស់ Solana នៅពេលអ្នកពិនិត្យ.",
          walletLabel:"អាសយដ្ឋានកាបូប Solana",
          walletPlaceholder:"បិទភ្ជាប់អាសយដ្ឋាន Solana…",
          checkBtn:"ពិនិត្យកាបូប",
          checking:"កំពុងអានខ្សែសង្វាក់…",
          resRku:"$rkuSOL ដែលកាន់",
          resSol:"សមតុល្យ SOL",
          resStake:"តម្លៃ stake",
          resUsd:"តម្លៃ",
          resShare:"ចំណែកនៃការផ្គត់ផ្គង់",
          resPoints:"ពិន្ទុ",
          pointsNone:"គ្មានអ្វីត្រូវបានបោះពុម្ពទេ — Raiku មិនមានកម្មវិធីពិន្ទុផ្លូវការទេ ដូច្នេះគ្មានសមតុល្យពិន្ទុនៅលើខ្សែសង្វាក់ទេ។",
          invalidAddr:"នោះមិនមើលទៅដូចជាអាសយដ្ឋាន Solana ត្រឹមត្រូវទេ។ សូមពិនិត្យ ហើយព្យាយាមម្តងទៀត។",
          lookupFail:"ការស្វែងរកបានបរាជ័យ — RPC សាធារណៈរបស់ Solana មិនបានឆ្លើយតបទេ។ សូមព្យាយាមម្តងទៀតក្នុងពេលបន្តិចទៀត។",
          checkedAt:"បានពិនិត្យ",
          viewExplorer:"មើលនៅ Solscan",
        },
        ne: {
          walletTitle:"तपाईंको वालेट जाँच्नुहोस्",
          walletTag:"Solana · अन-चेन खोज",
          walletIntro:"कुनै पनि Solana वालेट ठेगाना टाँसेर त्यसको $rkuSOL स्थिति सिधै चेनबाट पढ्नुहोस्: कुल टोकनहरू, तिनले प्रतिनिधित्व गर्ने SOL, र कुल आपूर्तिमा वालेटको हिस्सा। तपाईंले जाँच गर्ने क्षणमा ब्यालेन्सहरू सार्वजनिक Solana RPC बाट लाइभ ल्याइन्छ.",
          walletLabel:"Solana वालेट ठेगाना",
          walletPlaceholder:"Solana ठेगाना टाँस्नुहोस्…",
          checkBtn:"वालेट जाँच्नुहोस्",
          checking:"चेन पढिँदै छ…",
          resRku:"राखिएको $rkuSOL",
          resSol:"SOL ब्यालेन्स",
          resStake:"स्टेक मान",
          resUsd:"मान",
          resShare:"आपूर्तिमा हिस्सा",
          resPoints:"पोइन्टहरू",
          pointsNone:"केही प्रकाशित छैन — Raiku ले आधिकारिक पोइन्ट कार्यक्रम चलाउँदैन, त्यसैले चेनमा पोइन्ट ब्यालेन्स छैन।",
          invalidAddr:"यो मान्य Solana ठेगाना जस्तो देखिँदैन। जाँचेर फेरि प्रयास गर्नुहोस्।",
          lookupFail:"खोज असफल भयो — सार्वजनिक Solana RPC ले जवाफ दिएन। केही बेरमा फेरि प्रयास गर्नुहोस्।",
          checkedAt:"जाँचियो",
          viewExplorer:"Solscan मा हेर्नुहोस्",
        },
        si: {
          walletTitle:"ඔබේ පසුම්බිය පරීක්ෂා කරන්න",
          walletTag:"Solana · On-chain සෙවුම",
          walletIntro:"ඕනෑම Solana පසුම්බි ලිපිනයක් අලවා එහි $rkuSOL තත්ත්වය කෙලින්ම දාමයෙන් කියවන්න: මුළු ටෝකන, ඒවා නියෝජනය කරන SOL ප්‍රමාණය සහ මුළු සැපයුමේ පසුම්බියේ කොටස. ඔබ පරීක්ෂා කරන මොහොතේ ශේෂයන් පොදු Solana RPC එකකින් සජීවීව ගෙන එනු ලැබේ.",
          walletLabel:"Solana පසුම්බි ලිපිනය",
          walletPlaceholder:"Solana ලිපිනයක් අලවන්න…",
          checkBtn:"පසුම්බිය පරීක්ෂා කරන්න",
          checking:"දාමය කියවමින්…",
          resRku:"දරන $rkuSOL",
          resSol:"SOL ශේෂය",
          resStake:"Stake අගය",
          resUsd:"අගය",
          resShare:"සැපයුමේ කොටස",
          resPoints:"ලකුණු",
          pointsNone:"කිසිවක් ප්‍රකාශයට පත් කර නැත — Raiku නිල points වැඩසටහනක් ක්‍රියාත්මක නොකරයි, එබැවින් දාමයේ points ශේෂයක් නැත.",
          invalidAddr:"මෙය වලංගු Solana ලිපිනයක් ලෙස නොපෙනේ. පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
          lookupFail:"සෙවුම අසාර්ථක විය — පොදු Solana RPC එක ප්‍රතිචාර දැක්වූයේ නැත. මොහොතකින් නැවත උත්සාහ කරන්න.",
          checkedAt:"පරීක්ෂා කළා",
          viewExplorer:"Solscan හි බලන්න",
        },
        kk: {
          walletTitle:"Әмияныңызды тексеріңіз",
          walletTag:"Solana · On-chain іздеу",
          walletIntro:"Кез келген Solana әмиян мекенжайын қойып, оның $rkuSOL позициясын тікелей тізбектен оқыңыз: токендердің жалпы саны, олар білдіретін SOL және әмиянның жалпы ұсыныстағы үлесі. Баланстар тексеру сәтінде жалпы Solana RPC-ден тікелей алынады.",
          walletLabel:"Solana әмиянының мекенжайы",
          walletPlaceholder:"Solana мекенжайын қойыңыз…",
          checkBtn:"Әмиянды тексеру",
          checking:"Тізбек оқылуда…",
          resRku:"Ұсталған $rkuSOL",
          resSol:"SOL балансы",
          resStake:"Stake құны",
          resUsd:"Құны",
          resShare:"Ұсыныстағы үлес",
          resPoints:"Ұпайлар",
          pointsNone:"Ештеңе жарияланбаған — Raiku ресми ұпай бағдарламасын жүргізбейді, сондықтан тізбекте ұпай балансы жоқ.",
          invalidAddr:"Бұл жарамды Solana мекенжайына ұқсамайды. Тексеріп, қайта көріңіз.",
          lookupFail:"Іздеу сәтсіз аяқталды — жалпы Solana RPC жауап бермеді. Біраздан кейін қайта көріңіз.",
          checkedAt:"Тексерілді",
          viewExplorer:"Solscan-да көру",
        },
        uz: {
          walletTitle:"Hamyoningizni tekshiring",
          walletTag:"Solana · On-chain qidiruv",
          walletIntro:"Har qanday Solana hamyon manzilini joylashtirib, uning $rkuSOL pozitsiyasini to'g'ridan-to'g'ri zanjirdan o'qing: jami tokenlar, ular ifodalagan SOL va hamyonning jami taklifdagi ulushi. Balanslar tekshirish paytida umumiy Solana RPC dan jonli olinadi.",
          walletLabel:"Solana hamyon manzili",
          walletPlaceholder:"Solana manzilini joylashtiring…",
          checkBtn:"Hamyonni tekshirish",
          checking:"Zanjir o'qilmoqda…",
          resRku:"Ushlangan $rkuSOL",
          resSol:"SOL balansi",
          resStake:"Stake qiymati",
          resUsd:"Qiymat",
          resShare:"Taklifdagi ulush",
          resPoints:"Ballar",
          pointsNone:"Hech narsa e'lon qilinmagan — Raiku rasmiy ballar dasturini yuritmaydi, shuning uchun zanjirda ballar balansi yo'q.",
          invalidAddr:"Bu yaroqli Solana manziliga o'xshamaydi. Tekshirib, qayta urinib ko'ring.",
          lookupFail:"Qidiruv muvaffaqiyatsiz — umumiy Solana RPC javob bermadi. Birozdan keyin qayta urinib ko'ring.",
          checkedAt:"Tekshirildi",
          viewExplorer:"Solscan'da ko'rish",
        },
        az: {
          walletTitle:"Pul kisənizi yoxlayın",
          walletTag:"Solana · On-chain axtarış",
          walletIntro:"Hər hansı Solana pul kisəsi ünvanını yapışdıraraq onun $rkuSOL mövqeyini birbaşa zəncirdən oxuyun: ümumi tokenlər, onların təmsil etdiyi SOL və pul kisəsinin ümumi təklifdəki payı. Balanslar yoxladığınız anda ictimai Solana RPC-dən canlı alınır.",
          walletLabel:"Solana pul kisəsi ünvanı",
          walletPlaceholder:"Solana ünvanını yapışdırın…",
          checkBtn:"Pul kisəsini yoxla",
          checking:"Zəncir oxunur…",
          resRku:"Saxlanılan $rkuSOL",
          resSol:"SOL balansı",
          resStake:"Stake dəyəri",
          resUsd:"Dəyər",
          resShare:"Təklifdəki pay",
          resPoints:"Xallar",
          pointsNone:"Heç nə dərc olunmayıb — Raiku rəsmi xal proqramı aparmır, ona görə zəncirdə xal balansı yoxdur.",
          invalidAddr:"Bu, etibarlı Solana ünvanına oxşamır. Yoxlayıb yenidən cəhd edin.",
          lookupFail:"Axtarış uğursuz oldu — ictimai Solana RPC cavab vermədi. Bir azdan yenidən cəhd edin.",
          checkedAt:"Yoxlanıldı",
          viewExplorer:"Solscan-da bax",
        },
        ka: {
          walletTitle:"შეამოწმეთ თქვენი საფულე",
          walletTag:"Solana · On-chain ძებნა",
          walletIntro:"ჩასვით ნებისმიერი Solana საფულის მისამართი, რათა წაიკითხოთ მისი $rkuSOL პოზიცია პირდაპირ ჯაჭვიდან: ტოკენების საერთო რაოდენობა, რამდენ SOL-ს წარმოადგენენ ისინი და საფულის წილი მთლიან მიწოდებაში. ბალანსები მიიღება ცოცხლად საჯარო Solana RPC-დან შემოწმების მომენტში.",
          walletLabel:"Solana საფულის მისამართი",
          walletPlaceholder:"ჩასვით Solana მისამართი…",
          checkBtn:"საფულის შემოწმება",
          checking:"ჯაჭვი იკითხება…",
          resRku:"დაკავებული $rkuSOL",
          resSol:"SOL ბალანსი",
          resStake:"Stake ღირებულება",
          resUsd:"ღირებულება",
          resShare:"წილი მიწოდებაში",
          resPoints:"ქულები",
          pointsNone:"არაფერია გამოქვეყნებული — Raiku-ს არ აქვს ოფიციალური ქულების პროგრამა, ამიტომ ჯაჭვში ქულების ბალანსი არ არსებობს.",
          invalidAddr:"ეს არ ჰგავს სწორ Solana მისამართს. შეამოწმეთ და სცადეთ ხელახლა.",
          lookupFail:"ძებნა ვერ მოხერხდა — საჯარო Solana RPC-მ არ უპასუხა. სცადეთ ხელახლა ცოტა ხანში.",
          checkedAt:"შემოწმდა",
          viewExplorer:"ნახვა Solscan-ზე",
        },
        hy: {
          walletTitle:"Ստուգեք ձեր դրամապանակը",
          walletTag:"Solana · On-chain որոնում",
          walletIntro:"Տեղադրեք ցանկացած Solana դրամապանակի հասցե՝ նրա $rkuSOL դիրքը ուղղակիորեն շղթայից կարդալու համար՝ ընդհանուր թոքենները, թե որքան SOL են դրանք ներկայացնում, և դրամապանակի բաժինը ընդհանուր առաջարկում։ Մնացորդները ստացվում են ուղիղ հանրային Solana RPC-ից ստուգման պահին.",
          walletLabel:"Solana դրամապանակի հասցե",
          walletPlaceholder:"Տեղադրեք Solana հասցե…",
          checkBtn:"Ստուգել դրամապանակը",
          checking:"Շղթան կարդացվում է…",
          resRku:"Պահված $rkuSOL",
          resSol:"SOL մնացորդ",
          resStake:"Stake արժեք",
          resUsd:"Արժեք",
          resShare:"Բաժին առաջարկում",
          resPoints:"Միավորներ",
          pointsNone:"Ոչինչ հրապարակված չէ — Raiku-ն չունի պաշտոնական միավորների ծրագիր, այնպես որ շղթայում միավորների մնացորդ չկա։",
          invalidAddr:"Սա չի նմանվում վավեր Solana հասցեի։ Ստուգեք և կրկին փորձեք։",
          lookupFail:"Որոնումը ձախողվեց — հանրային Solana RPC-ն չպատասխանեց։ Փորձեք կրկին մի փոքր հետո։",
          checkedAt:"Ստուգված է",
          viewExplorer:"Դիտել Solscan-ում",
        },
        ku: {
          walletTitle:"Berîka xwe kontrol bikin",
          walletTag:"Solana · Lêgerîna on-chain",
          walletIntro:"Navnîşana berîka Solana ya her yekê bixin da ku pozîsyona $rkuSOL ya wê rasterast ji zincîrê bixwînin: tevahiya tokenan, ew çiqas SOL temsîl dikin û para berîkê di tevahiya pêşkêşiyê de. Balans di dema kontrolkirinê de ji RPC-ya giştî ya Solana bi zindî têne girtin.",
          walletLabel:"Navnîşana berîka Solana",
          walletPlaceholder:"Navnîşana Solana bixin…",
          checkBtn:"Berîkê kontrol bike",
          checking:"Zincîr tê xwendin…",
          resRku:"$rkuSOL ya hatî girtin",
          resSol:"Balansa SOL",
          resStake:"Nirxa stake",
          resUsd:"Nirx",
          resShare:"Par di pêşkêşiyê de",
          resPoints:"Pûan",
          pointsNone:"Ti tişt nehatiye weşandin — Raiku bernameyeke xalan a fermî nake, ji ber vê yekê di zincîrê de balansa xalan tune.",
          invalidAddr:"Ev mîna navnîşana Solana ya derbasdar xuya nake. Kontrol bikin û dîsa biceribînin.",
          lookupFail:"Lêgerîn bi ser neket — RPC-ya giştî ya Solana bersiv neda. Piştî demekê dîsa biceribînin.",
          checkedAt:"Hat kontrolkirin",
          viewExplorer:"Li Solscan bibîne",
        },
        ig: {
          walletTitle:"Lelee akpa ego gị",
          walletTag:"Solana · Nchọ on-chain",
          walletIntro:"Tinye adreesị obere akpa Solana ọ bụla iji gụọ ọnọdụ $rkuSOL ya ozugbo site na agbụ: ngụkọta token, SOL ole ha na-anọchite anya, na òkè obere akpa ahụ na ngụkọta ọkọnọ. A na-eweta nguzozi ndụ site na Solana RPC ọha n'oge ị na-enyocha.",
          walletLabel:"Adreesị akpa ego Solana",
          walletPlaceholder:"Tinye adreesị Solana…",
          checkBtn:"Lelee akpa ego",
          checking:"Na-agụ agbụ…",
          resRku:"$rkuSOL ejidere",
          resSol:"Nguzozi SOL",
          resStake:"Uru stake",
          resUsd:"Uru",
          resShare:"Òkè nke ọkọnọ",
          resPoints:"Isi",
          pointsNone:"Ọ dịghị ihe ebipụtara — Raiku anaghị agba mmemme isi gọọmentị, yabụ ọ dịghị nguzozi isi na agbụ.",
          invalidAddr:"Nke ahụ adịghị ka adreesị Solana ziri ezi. Lelee ma gbalịa ọzọ.",
          lookupFail:"Nchọ ahụ dara — Solana RPC ọha azaghị. Gbalịa ọzọ n'oge na-adịghị anya.",
          checkedAt:"Eleleela",
          viewExplorer:"Lee na Solscan",
        },
        so: {
          walletTitle:"Hubi boorsadaada",
          walletTag:"Solana · Raadin on-chain",
          walletIntro:"Ku dheji cinwaanka boorsada Solana kasta si aad u akhrido booska $rkuSOL si toos ah silsiladda: wadarta tokens, inta SOL ay matalaan, iyo saamiga boorsada ee sahayda guud. Hadhaaga waxaa si toos ah looga soo qaadaa RPC guud ee Solana marka aad hubiso.",
          walletLabel:"Cinwaanka boorsada Solana",
          walletPlaceholder:"Ku dheji cinwaan Solana…",
          checkBtn:"Hubi boorsada",
          checking:"Waa la akhrinayaa silsiladda…",
          resRku:"$rkuSOL la haysto",
          resSol:"Hadhaaga SOL",
          resStake:"Qiimaha stake",
          resUsd:"Qiime",
          resShare:"Saamiga sahayda",
          resPoints:"Dhibco",
          pointsNone:"Waxba lama daabicin — Raiku ma wado barnaamij dhibco rasmi ah, sidaa darteed ma jiro hadhaag dhibco oo silsiladda ku jira.",
          invalidAddr:"Taasi uma eka cinwaan Solana oo sax ah. Hubi oo mar kale isku day.",
          lookupFail:"Raadintu way fashilantay — RPC guud ee Solana ma uusan jawaabin. Mar kale isku day daqiiqad ka dib.",
          checkedAt:"La hubiyay",
          viewExplorer:"Ku arag Solscan",
        },
        mg: {
          walletTitle:"Jereo ny kitaponao",
          walletTag:"Solana · Fikarohana on-chain",
          walletIntro:"Apetaho ny adiresin'ny poketra Solana rehetra mba hamakiana ny toeran'ny $rkuSOL avy hatrany amin'ny rojo: ny totalin'ny token, ny SOL asehony, ary ny anjaran'ny poketra amin'ny famatsiana manontolo. Ny fifandanjana dia alaina mivantana avy amin'ny RPC Solana ampahibemaso amin'ny fotoana anamarinanao.",
          walletLabel:"Adiresin'ny kitapo Solana",
          walletPlaceholder:"Apetaho adiresy Solana…",
          checkBtn:"Jereo ny kitapo",
          checking:"Mamaky ny rojo…",
          resRku:"$rkuSOL voatazona",
          resSol:"Fifandanjana SOL",
          resStake:"Sanda stake",
          resUsd:"Sanda",
          resShare:"Anjara amin'ny famatsiana",
          resPoints:"Isa",
          pointsNone:"Tsy misy navoaka — Raiku tsy manana programa isa ofisialy, ka tsy misy fifandanjana isa ao amin'ny rojo.",
          invalidAddr:"Tsy toa adiresy Solana manan-kery izany. Jereo ary andramo indray.",
          lookupFail:"Tsy nahomby ny fikarohana — tsy namaly ny RPC Solana ampahibemaso. Andramo indray afaka fotoana fohy.",
          checkedAt:"Nojerena",
          viewExplorer:"Jereo ao amin'ny Solscan",
        },
        ht: {
          walletTitle:"Verifye bous ou",
          walletTag:"Solana · Rechèch on-chain",
          walletIntro:"Kole nenpòt adrès bous Solana pou w li pozisyon $rkuSOL li dirèkteman nan chèn nan: total token yo, konbyen SOL yo reprezante, ak pati bous la nan rezèv total la. Balans yo rale an dirèk nan yon RPC piblik Solana nan moman w tcheke a.",
          walletLabel:"Adrès bous Solana",
          walletPlaceholder:"Kole yon adrès Solana…",
          checkBtn:"Verifye bous",
          checking:"L ap li chèn nan…",
          resRku:"$rkuSOL kenbe",
          resSol:"Balans SOL",
          resStake:"Valè stake",
          resUsd:"Valè",
          resShare:"Pati nan rezèv la",
          resPoints:"Pwen",
          pointsNone:"Anyen pa pibliye — Raiku pa gen pwogram pwen ofisyèl, kidonk pa gen balans pwen on-chain.",
          invalidAddr:"Sa pa sanble yon adrès Solana valab. Tcheke epi eseye ankò.",
          lookupFail:"Rechèch la echwe — RPC piblik Solana a pa reponn. Eseye ankò nan yon moman.",
          checkedAt:"Verifye",
          viewExplorer:"Gade sou Solscan",
        },
        ca: {
          walletTitle:"Comprova la teva cartera",
          walletTag:"Solana · Cerca on-chain",
          walletIntro:"Enganxeu qualsevol adreça de cartera Solana per llegir la seva posició $rkuSOL directament de la cadena: el total de tokens, quant SOL representen i la part de la cartera en l'oferta total. Els saldos s'obtenen en directe d'un RPC públic de Solana en el moment de la comprovació.",
          walletLabel:"Adreça de cartera Solana",
          walletPlaceholder:"Enganxeu una adreça Solana…",
          checkBtn:"Comprova la cartera",
          checking:"S'està llegint la cadena…",
          resRku:"$rkuSOL en possessió",
          resSol:"Saldo SOL",
          resStake:"Valor de stake",
          resUsd:"Valor",
          resShare:"Part de l'oferta",
          resPoints:"Punts",
          pointsNone:"Res publicat — Raiku no té cap programa oficial de punts, així que no existeix cap saldo de punts on-chain.",
          invalidAddr:"Això no sembla una adreça Solana vàlida. Comproveu-ho i torneu-ho a provar.",
          lookupFail:"La cerca ha fallat — l'RPC públic de Solana no ha respost. Torneu-ho a provar d'aquí a un moment.",
          checkedAt:"Comprovat",
          viewExplorer:"Veure a Solscan",
        },

      };
      /* ——— Holder Card strings ——— */
      var CARD_I18N = {
        en: {
          sadCta:"Don't leave Ryku sad — stake your SOL for $rkuSOL and join the holders.", sub:"$rkuSOL Holder Card", rank:"leaderboard rank", bal:"$rkuSOL BALANCE", days:"DAYS HELD", score:"SCORE", black:"BLACKLINE POWER",
          blackNote:"Blackline Power is an estimate from live on-chain validator data: your share of the Raiku validator's leader slots per year.",
          note:"Score = on-chain balance-days (balance × days held; it stops while the balance is zero). Days Held starts at first detected $rkuSOL acquisition.",
          dl:"Download card (PNG)", solscan:"View on Solscan", share:"Share on X", none:"No $rkuSOL yet",
          copyLink:"Copy link", copied:"Link copied!", watchSave:"☆ Watch", watchSaved:"★ Watching",
          proj:"Score in 30 days: {a} · 90 days: {b} — if you keep holding",
          hist:"Reconstructing holding history from past transactions…", rankp:"Ranking this wallet against all holders…",
          rankNote:"Rank is by holder score (balance-days), from the leaderboard updated",
          rankBalNote:"Rank is by current $rkuSOL balance across every holder, read live from the chain (score leaderboard unavailable).",
          comm:"Community holder card, computed locally in your browser — not an official Raiku points programme. The address is sent only to the public Solana RPC endpoints this page connects to; nothing is stored.",
          partial:"Part of this wallet's history could not be read in full, so its score is an estimate. Days held is exact." },
        id: {
          sadCta:"Jangan biarkan Ryku sedih — stake SOL-mu jadi $rkuSOL dan bergabunglah dengan para holder.", sub:"$rkuSOL Holder Card", rank:"peringkat leaderboard", bal:"SALDO $rkuSOL", days:"HARI DIPEGANG", score:"SKOR", black:"BLACKLINE POWER",
          blackNote:"Blackline Power adalah perkiraan dari data validator on-chain live: porsi slot leader validator Raiku per tahun milikmu.",
          note:"Skor = saldo-harian on-chain (saldo × hari dipegang; berhenti saat saldo nol). Hari Dipegang dimulai dari akuisisi $rkuSOL pertama yang terdeteksi.",
          dl:"Unduh kartu (PNG)", solscan:"Lihat di Solscan", share:"Bagikan di X", none:"Belum ada $rkuSOL",
          copyLink:"Salin link", copied:"Link tersalin!", watchSave:"☆ Pantau", watchSaved:"★ Dipantau",
          proj:"Skor dalam 30 hari: {a} · 90 hari: {b} — jika tetap dipegang",
          hist:"Menyusun ulang riwayat kepemilikan dari transaksi lampau…", rankp:"Mengurutkan dompet ini di antara semua holder…",
          rankNote:"Peringkat berdasarkan skor holder (saldo-harian), dari leaderboard yang diperbarui",
          rankBalNote:"Peringkat berdasarkan saldo $rkuSOL saat ini di antara semua holder, dibaca live dari chain (leaderboard skor tidak tersedia).",
          comm:"Kartu holder komunitas, dihitung lokal di browsermu — bukan program poin resmi Raiku. Alamat hanya dikirim ke endpoint RPC publik Solana yang dihubungi halaman ini; tidak ada yang disimpan.",
          partial:"Sebagian riwayat dompet ini tidak terbaca penuh, jadi skornya adalah perkiraan. Hari dipegang tetap tepat." },
        hi: {
          sadCta:"Ryku को उदास न छोड़ें — अपने SOL को $rkuSOL के लिए स्टेक करें और होल्डर्स में शामिल हों।", sub:"$rkuSOL Holder Card", rank:"लीडरबोर्ड रैंक", bal:"$rkuSOL बैलेंस", days:"रखे गए दिन", score:"स्कोर",
          note:"स्कोर = ऑन-चेन बैलेंस-दिन। रखे गए दिन पहले पाए गए $rkuSOL अधिग्रहण से शुरू होते हैं।",
          dl:"कार्ड डाउनलोड करें (PNG)", solscan:"Solscan पर देखें", none:"अभी $rkuSOL नहीं है",
          hist:"पिछले लेनदेन से होल्डिंग इतिहास बनाया जा रहा है…", rankp:"सभी होल्डर्स के बीच इस वॉलेट की रैंकिंग हो रही है…",
          rankNote:"रैंक होल्डर स्कोर (बैलेंस-दिन) के आधार पर है, अपडेट किए गए लीडरबोर्ड से",
          comm:"सामुदायिक होल्डर कार्ड, आपके ब्राउज़र में स्थानीय रूप से गणना किया गया — Raiku का आधिकारिक पॉइंट्स कार्यक्रम नहीं। पता केवल उन सार्वजनिक Solana RPC एंडपॉइंट्स को भेजा जाता है जिनसे यह पेज जुड़ता है; कुछ भी संग्रहीत नहीं होता।",
          partial:"इस वॉलेट का लेनदेन इतिहास बहुत लंबा है, इसलिए इसका स्कोर साप्ताहिक नमूनों से अनुमानित है। रखे गए दिन सटीक हैं।" },
        zh: {
          sadCta:"别让 Ryku 难过——把你的 SOL 质押成 $rkuSOL，加入持有者的行列。", sub:"$rkuSOL Holder Card", rank:"排行榜排名", bal:"$rkuSOL 余额", days:"持有天数", score:"分数",
          note:"分数 = 链上余额天数。持有天数从首次检测到的 $rkuSOL 获取开始计算。",
          dl:"下载卡片 (PNG)", solscan:"在 Solscan 查看", none:"尚未持有 $rkuSOL",
          hist:"正在从历史交易重建持有记录…", rankp:"正在与所有持有人进行排名…",
          rankNote:"排名依据持有人分数（余额天数），来自更新于",
          comm:"社区持有人卡片，在您的浏览器中本地计算——并非 Raiku 官方积分计划。地址仅发送到本页连接的公共 Solana RPC 端点；不会存储任何内容。",
          partial:"该钱包交易历史很长，分数根据每周样本估算。持有天数是准确的。" },
        th: {
          sadCta:"อย่าปล่อยให้ Ryku เศร้า — สเตก SOL ของคุณเป็น $rkuSOL แล้วมาร่วมเป็นผู้ถือด้วยกัน", sub:"$rkuSOL Holder Card", rank:"อันดับลีดเดอร์บอร์ด", bal:"ยอดคงเหลือ $rkuSOL", days:"วันที่ถือครอง", score:"คะแนน",
          note:"คะแนน = ยอดคงเหลือ-วันบนเชน วันที่ถือครองเริ่มจากวันที่ตรวจพบการได้รับ $rkuSOL ครั้งแรก",
          dl:"ดาวน์โหลดการ์ด (PNG)", solscan:"ดูบน Solscan", none:"ยังไม่มี $rkuSOL",
          hist:"กำลังสร้างประวัติการถือครองจากธุรกรรมที่ผ่านมา…", rankp:"กำลังจัดอันดับวอลเล็ตนี้เทียบกับผู้ถือทั้งหมด…",
          rankNote:"อันดับตามคะแนนผู้ถือ (ยอดคงเหลือ × วัน) จากตารางอันดับที่อัปเดตเมื่อ",
          comm:"การ์ดผู้ถือของชุมชน คำนวณภายในเบราว์เซอร์ของคุณ — ไม่ใช่โปรแกรมคะแนนอย่างเป็นทางการของ Raiku ที่อยู่จะถูกส่งไปยังปลายทาง Solana RPC สาธารณะที่หน้านี้เชื่อมต่อเท่านั้น ไม่มีการจัดเก็บใด ๆ",
          partial:"กระเป๋านี้มีประวัติธุรกรรมยาวมาก คะแนนจึงประมาณจากตัวอย่างรายสัปดาห์ จำนวนวันที่ถือถูกต้อง" },
        vi: {
          sadCta:"Đừng để Ryku buồn — hãy stake SOL của bạn thành $rkuSOL và gia nhập các holder.", sub:"$rkuSOL Holder Card", rank:"hạng bảng xếp hạng", bal:"SỐ DƯ $rkuSOL", days:"SỐ NGÀY NẮM GIỮ", score:"ĐIỂM",
          note:"Điểm = số dư-ngày on-chain. Số ngày nắm giữ bắt đầu từ lần nhận $rkuSOL đầu tiên được phát hiện.",
          dl:"Tải thẻ (PNG)", solscan:"Xem trên Solscan", none:"Chưa có $rkuSOL",
          hist:"Đang dựng lại lịch sử nắm giữ từ các giao dịch trước…", rankp:"Đang xếp hạng ví này so với mọi holder…",
          rankNote:"Xếp hạng theo điểm người nắm giữ (số dư × ngày), từ bảng xếp hạng cập nhật",
          comm:"Thẻ holder cộng đồng, được tính ngay trong trình duyệt của bạn — không phải chương trình điểm chính thức của Raiku. Địa chỉ chỉ được gửi tới các endpoint Solana RPC công khai mà trang này kết nối; không có gì được lưu trữ.",
          partial:"Ví này có lịch sử giao dịch rất dài nên điểm được ước tính từ mẫu hàng tuần. Số ngày nắm giữ là chính xác." },
        ru: {
          sadCta:"Не оставляйте Ryku грустить — застейкайте свой SOL в $rkuSOL и присоединяйтесь к держателям.", sub:"$rkuSOL Holder Card", rank:"место в лидерборде", bal:"БАЛАНС $rkuSOL", days:"ДНЕЙ УДЕРЖАНИЯ", score:"СЧЁТ",
          note:"Счёт = баланс-дни в блокчейне. Дни удержания отсчитываются с первого обнаруженного приобретения $rkuSOL.",
          dl:"Скачать карточку (PNG)", solscan:"Смотреть на Solscan", none:"$rkuSOL пока нет",
          hist:"Восстанавливаем историю удержания из прошлых транзакций…", rankp:"Сравниваем этот кошелёк со всеми держателями…",
          rankNote:"Рейтинг по баллам держателя (баланс × дни), из таблицы лидеров, обновлённой",
          comm:"Карточка держателя сообщества, вычисляется локально в вашем браузере — это не официальная программа баллов Raiku. Адрес отправляется только публичным эндпоинтам Solana RPC, к которым подключается эта страница; ничего не сохраняется.",
          partial:"У этого кошелька очень длинная история транзакций, поэтому баллы оценены по еженедельным выборкам. Дни владения точны." },
        sw: {
          sadCta:"Usimwache Ryku akiwa na huzuni — weka SOL yako kuwa $rkuSOL na ujiunge na wenye kushikilia.", sub:"$rkuSOL Holder Card", rank:"nafasi kwenye leaderboard", bal:"SALIO LA $rkuSOL", days:"SIKU ZILIZOSHKILIWA", score:"ALAMA",
          note:"Alama = salio-siku za on-chain. Siku Zilizoshikiliwa huanza tangu upataji wa kwanza wa $rkuSOL uliogunduliwa.",
          dl:"Pakua kadi (PNG)", solscan:"Tazama kwenye Solscan", none:"Hakuna $rkuSOL bado",
          hist:"Inajenga upya historia ya kushikilia kutoka miamala iliyopita…", rankp:"Inapanga pochi hii dhidi ya waholdi wote…",
          rankNote:"Nafasi ni kwa alama za mmiliki (salio × siku), kutoka ubao wa viongozi uliosasishwa",
          comm:"Kadi ya mholdi wa jamii, imekokotolewa ndani ya kivinjari chako — si programu rasmi ya pointi ya Raiku. Anwani hutumwa tu kwa ncha za umma za Solana RPC ambazo ukurasa huu huunganisha; hakuna kinachohifadhiwa.",
          partial:"Mkoba huu una historia ndefu sana ya miamala, kwa hiyo alama zake zinakadiriwa kutoka sampuli za kila wiki. Siku za kushikilia ni sahihi." },
        ha: {
          sadCta:"Kada ku bar Ryku cikin baƙin ciki — ku yi staking SOL ɗinku zuwa $rkuSOL ku shiga masu riƙewa.", sub:"$rkuSOL Holder Card", rank:"matsayi a leaderboard", bal:"MA'AUNIN $rkuSOL", days:"KWANAKIN RIƘEWA", score:"MAKI",
          note:"Maki = ma'auni-kwanaki a kan chain. Kwanakin Riƙewa suna farawa daga samun $rkuSOL na farko da aka gano.",
          dl:"Sauke kati (PNG)", solscan:"Duba a Solscan", none:"Babu $rkuSOL tukuna",
          hist:"Ana sake gina tarihin riƙewa daga ma'amaloli da suka gabata…", rankp:"Ana jera wannan wallet a cikin duk masu riƙewa…",
          rankNote:"Matsayi bisa maki na mai riƙe (ma'auni × kwanaki), daga allon jagorori da aka sabunta",
          comm:"Katin mai riƙewa na al'umma, ana lissafa shi a cikin browser ɗinka — ba shirin maki na hukuma na Raiku ba ne. Ana aika adireshin ne kawai zuwa Solana RPC na jama'a da wannan shafi ke haɗawa; ba a adana komai.",
          partial:"Wannan walat yana da dogon tarihin mu'amala, don haka ana kimanta makinsa daga samfurin mako-mako. Kwanakin riƙe daidai ne." },
        yo: {
          sadCta:"Má ṣe fi Ryku sílẹ̀ ní ìbànújẹ́ — stake SOL rẹ sí $rkuSOL kí o sì dara pọ̀ mọ́ àwọn tó ní i.", sub:"$rkuSOL Holder Card", rank:"ipò leaderboard", bal:"ÌWỌ̀N $rkuSOL", days:"ỌJỌ́ TÍ A DÌ MÚ", score:"ÀMÌ",
          note:"Àmì = ìwọ̀n-ọjọ́ on-chain. Ọjọ́ tí a dì mú bẹ̀rẹ̀ láti ìgbà àkọ́kọ́ tí a rí ìgbà $rkuSOL.",
          dl:"Ṣe ìgbàsílẹ̀ káàdì (PNG)", solscan:"Wo ó lórí Solscan", none:"Kò sí $rkuSOL síbẹ̀",
          hist:"Ń tún ìtàn dídìmú ṣe láti àwọn ìṣòwò tí ó kọjá…", rankp:"Ń ṣe ipò wallet yìí láàárín gbogbo àwọn olùní…",
          rankNote:"Ipo da lori ami oludimu (iwontunwonsi × ọjọ), lati igbimọ aṣaaju ti a ṣe imudojuiwọn",
          comm:"Káàdì olùní àwùjọ, a ṣírò rẹ̀ nínú browser rẹ — kì í ṣe ètò àmì tìjọba ti Raiku. A ń rán adirẹsi náà lọ sí àwọn endpoint Solana RPC gbogbo ènìyàn tí ojúewé yìí sopọ̀ mọ́ nìkan; a kò fi nǹkan pamọ́.",
          partial:"Apamọwọ yii ni itan idunadura gigun pupọ, nitorinaa a ṣe iṣiro ami rẹ lati awọn ayẹwo ọsẹ. Awọn ọjọ ti a dimu jẹ deede." },
        am: {
          sadCta:"Rykuን አዝኖ አትተዉት — SOLዎን ወደ $rkuSOL ያስቀምጡ እና ከያዢዎቹ ጋር ይቀላቀሉ።", sub:"$rkuSOL Holder Card", rank:"የመሪዎች ሰንጠረዥ ደረጃ", bal:"$rkuSOL ሚዛን", days:"የተያዙ ቀናት", score:"ነጥብ",
          note:"ነጥብ = on-chain የሚዛን-ቀናት። የተያዙ ቀናት ከመጀመሪያው ከተገኘው የ$rkuSOL ግዢ ጀምሮ ይቆጠራል።",
          dl:"ካርድ አውርድ (PNG)", solscan:"በSolscan ይመልከቱ", none:"ገና $rkuSOL የለም",
          hist:"የይዞታ ታሪክን ካለፉ ግብይቶች እንደገና በመገንባት ላይ…", rankp:"ይህንን ዋሌት ከሁሉም ያዢዎች ጋር በማወዳደር ላይ…",
          rankNote:"ደረጃው በያዥ ነጥብ (ቀሪ × ቀናት) ላይ የተመሠረተ ነው፣ ከተዘመነው የሊደርቦርድ",
          comm:"የማህበረሰብ ያዢ ካርድ፣ በአሳሽዎ ውስጥ በአካባቢው ይሰላል — የRaiku ኦፊሴላዊ የነጥብ ፕሮግራም አይደለም። አድራሻው የሚላከው ይህ ገጽ ወደሚያገናኛቸው የሕዝብ Solana RPC መድረሻዎች ብቻ ነው፤ ምንም አይቀመጥም።",
          partial:"ይህ ዋሌት በጣም ረጅም የግብይት ታሪክ ስላለው ነጥቡ ከሳምንታዊ ናሙናዎች ይገመታል። የተያዙ ቀናት ትክክል ናቸው።" },
        zu: {
          sadCta:"Ungamshiyi uRyku edabukile — stake i-SOL yakho ibe yi-$rkuSOL bese ujoyina abanini.", sub:"$rkuSOL Holder Card", rank:"izinga lebhodi labaholi", bal:"IBHALANSI YE-$rkuSOL", days:"IZINSUKU EZIBANJIWE", score:"AMAPHUZU",
          note:"Amaphuzu = ibhalansi-izinsuku eziku-chain. Izinsuku Ezibanjiwe ziqala ekutholweni kokuqala kwe-$rkuSOL okutholiwe.",
          dl:"Landa ikhadi (PNG)", solscan:"Buka ku-Solscan", none:"Ayikho i-$rkuSOL okwamanje",
          hist:"Yakha kabusha umlando wokubamba kusuka kokwenziwe okudlule…", rankp:"Ibekela le wallet uma iqhathaniswa nabo bonke abanikazi…",
          rankNote:"Isikhundla sisekelwe kumaphuzu omnikazi (ibhalansi × izinsuku), kusuka ebhodini labaholi elibuyekeziwe",
          comm:"Ikhadi lomnikazi womphakathi, libalwa endaweni kusiphequluli sakho — akulona uhlelo lwamaphuzu olusemthethweni lwe-Raiku. Ikheli lithunyelwa kuphela kuziphetho ze-Solana RPC zomphakathi leli khasi elixhuma kuzo; akukho okugcinwayo.",
          partial:"Lesi sikhwama sinomlando omude kakhulu wokuthengiselana, ngakho amaphuzu aso alinganiselwa kumasampuli amasonto onke. Izinsuku ezibanjwe zinembile." },
        es: {
          sadCta:"No dejes triste a Ryku: haz staking de tu SOL por $rkuSOL y únete a los holders.",
          sub:"Tarjeta de holder $rkuSOL",
          rank:"puesto en el ranking",
          bal:"SALDO $rkuSOL",
          days:"DÍAS EN CARTERA",
          score:"PUNTUACIÓN",
          note:"Puntuación = días-saldo on-chain. Los días en cartera empiezan en la primera adquisición de $rkuSOL detectada.",
          dl:"Descargar tarjeta (PNG)",
          solscan:"Ver en Solscan",
          none:"Aún sin $rkuSOL",
          hist:"Reconstruyendo el historial desde transacciones pasadas…",
          rankp:"Clasificando esta billetera frente a todos los holders…",
          rankNote:"La clasificación es por puntuación del titular (saldo × días), desde la tabla actualizada",
          comm:"Tarjeta comunitaria de holder, calculada localmente en tu navegador — no es un programa oficial de puntos de Raiku. La dirección solo se envía a los RPC públicos de Solana a los que se conecta esta página; nada se almacena.",
          partial:"Esta billetera tiene un historial de transacciones muy largo, así que su puntuación se estima con muestras semanales. Los días de tenencia son exactos."
        },
        ar: {
          sadCta:"لا تترك Ryku حزينًا — خزّن SOL الخاص بك مقابل $rkuSOL وانضم إلى الحاملين.",
          sub:"بطاقة حامل $rkuSOL",
          rank:"ترتيب المتصدرين",
          bal:"رصيد $rkuSOL",
          days:"أيام الاحتفاظ",
          score:"النقاط",
          note:"النقاط = أيام-أرصدة على السلسلة. تبدأ أيام الاحتفاظ من أول اقتناء مكتشف لـ $rkuSOL.",
          dl:"تنزيل البطاقة (PNG)",
          solscan:"عرض على Solscan",
          none:"لا $rkuSOL بعد",
          hist:"جارٍ إعادة بناء سجل الاحتفاظ من المعاملات السابقة…",
          rankp:"جارٍ ترتيب هذه المحفظة مقابل جميع الحاملين…",
          rankNote:"الترتيب حسب نقاط الحامل (الرصيد × الأيام)، من لوحة المتصدرين المحدثة في",
          comm:"بطاقة حامل مجتمعية، تُحسب محلياً في متصفحك — ليست برنامج نقاط رسمياً من Raiku. يُرسل العنوان فقط إلى نقاط RPC العامة لـ Solana التي تتصل بها هذه الصفحة؛ لا يُخزَّن شيء.",
          partial:"هذه المحفظة لديها سجل معاملات طويل جدًا، لذا تُقدَّر نقاطها من عينات أسبوعية. أيام الاحتفاظ دقيقة."
        },
        fr: {
          sadCta:"Ne laissez pas Ryku triste — stakez votre SOL en $rkuSOL et rejoignez les holders.",
          sub:"Carte de détenteur $rkuSOL",
          rank:"rang au classement",
          bal:"SOLDE $rkuSOL",
          days:"JOURS DÉTENUS",
          score:"SCORE",
          note:"Score = jours-soldes on-chain. Les jours détenus commencent à la première acquisition de $rkuSOL détectée.",
          dl:"Télécharger la carte (PNG)",
          solscan:"Voir sur Solscan",
          none:"Pas encore de $rkuSOL",
          hist:"Reconstruction de l'historique depuis les transactions passées…",
          rankp:"Classement de ce portefeuille parmi tous les détenteurs…",
          rankNote:"Le classement est basé sur le score du détenteur (solde × jours), depuis le classement mis à jour",
          comm:"Carte communautaire de détenteur, calculée localement dans votre navigateur — pas un programme officiel de points Raiku. L'adresse n'est envoyée qu'aux RPC publics Solana auxquels cette page se connecte ; rien n'est stocké.",
          partial:"Ce portefeuille a un historique de transactions très long, son score est donc estimé à partir d'échantillons hebdomadaires. Les jours de détention sont exacts."
        },
        bn: {
          sadCta:"Ryku-কে দুঃখী রেখে যাবেন না — আপনার SOL স্টেক করে $rkuSOL নিন এবং হোল্ডারদের সঙ্গে যোগ দিন।",
          sub:"$rkuSOL হোল্ডার কার্ড",
          rank:"লিডারবোর্ড র‍্যাঙ্ক",
          bal:"$rkuSOL ব্যালেন্স",
          days:"ধরে রাখা দিন",
          score:"স্কোর",
          note:"স্কোর = অন-চেইন ব্যালেন্স-দিন। ধরে রাখা দিন প্রথম শনাক্ত $rkuSOL অর্জন থেকে শুরু হয়।",
          dl:"কার্ড ডাউনলোড করুন (PNG)",
          solscan:"Solscan-এ দেখুন",
          none:"এখনো $rkuSOL নেই",
          hist:"অতীত লেনদেন থেকে ধরে রাখার ইতিহাস পুনর্গঠন করা হচ্ছে…",
          rankp:"সব হোল্ডারের বিপরীতে এই ওয়ালেটকে র‍্যাঙ্ক করা হচ্ছে…",
          rankNote:"র‍্যাংক হোল্ডারের স্কোর (ব্যালেন্স × দিন) অনুযায়ী, আপডেট করা লিডারবোর্ড থেকে",
          comm:"কমিউনিটি হোল্ডার কার্ড, আপনার ব্রাউজারে স্থানীয়ভাবে গণনা করা — Raiku-এর অফিসিয়াল পয়েন্ট প্রোগ্রাম নয়। ঠিকানাটি শুধু এই পেজ যেসব পাবলিক Solana RPC-তে সংযোগ করে সেখানেই পাঠানো হয়; কিছুই সংরক্ষিত হয় না।",
          partial:"এই ওয়ালেটের লেনদেনের ইতিহাস খুব দীর্ঘ, তাই এর স্কোর সাপ্তাহিক নমুনা থেকে অনুমান করা হয়েছে। ধারণের দিন সঠিক।"
        },
        pt: {
          sadCta:"Não deixe o Ryku triste — faça staking do seu SOL por $rkuSOL e junte-se aos holders.",
          sub:"Cartão de holder $rkuSOL",
          rank:"posição no ranking",
          bal:"SALDO $rkuSOL",
          days:"DIAS DETIDOS",
          score:"PONTUAÇÃO",
          note:"Pontuação = dias-saldo on-chain. Os dias detidos começam na primeira aquisição de $rkuSOL detectada.",
          dl:"Baixar cartão (PNG)",
          solscan:"Ver no Solscan",
          none:"Ainda sem $rkuSOL",
          hist:"Reconstruindo o histórico a partir de transações passadas…",
          rankp:"Classificando esta carteira entre todos os holders…",
          rankNote:"A classificação é pela pontuação do titular (saldo × dias), da tabela atualizada",
          comm:"Cartão comunitário de holder, calculado localmente no seu navegador — não é um programa oficial de pontos da Raiku. O endereço é enviado apenas aos RPCs públicos da Solana aos quais esta página se conecta; nada é armazenado.",
          partial:"Esta carteira tem um histórico de transações muito longo, então sua pontuação é estimada a partir de amostras semanais. Os dias de posse são exatos."
        },
        ur: {
          sadCta:"Ryku کو اداس نہ چھوڑیں — اپنے SOL کو $rkuSOL کے لیے اسٹیک کریں اور ہولڈرز میں شامل ہوں۔",
          sub:"$rkuSOL ہولڈر کارڈ",
          rank:"لیڈر بورڈ درجہ",
          bal:"$rkuSOL بیلنس",
          days:"رکھے گئے دن",
          score:"اسکور",
          note:"اسکور = آن چین بیلنس-دن۔ رکھے گئے دن پہلی شناخت شدہ $rkuSOL حصول سے شروع ہوتے ہیں۔",
          dl:"کارڈ ڈاؤن لوڈ کریں (PNG)",
          solscan:"Solscan پر دیکھیں",
          none:"ابھی $rkuSOL نہیں",
          hist:"ماضی کے لین دین سے رکھنے کی تاریخ دوبارہ بنائی جا رہی ہے…",
          rankp:"اس والیٹ کو تمام ہولڈرز کے مقابلے میں درجہ دیا جا رہا ہے…",
          rankNote:"درجہ بندی ہولڈر کے اسکور (بیلنس × دن) پر مبنی ہے، اپ ڈیٹ شدہ لیڈر بورڈ سے",
          comm:"کمیونٹی ہولڈر کارڈ، آپ کے براؤزر میں مقامی طور پر شمار شدہ — Raiku کا سرکاری پوائنٹس پروگرام نہیں۔ پتہ صرف ان عوامی Solana RPC اینڈ پوائنٹس کو بھیجا جاتا ہے جن سے یہ صفحہ جڑتا ہے؛ کچھ محفوظ نہیں ہوتا۔",
          partial:"اس والیٹ کی لین دین کی تاریخ بہت لمبی ہے، اس لیے اس کا اسکور ہفتہ وار نمونوں سے لگایا گیا ہے۔ رکھے گئے دن درست ہیں۔"
        },
        de: {
          sadCta:"Lassen Sie Ryku nicht traurig zurück — staken Sie Ihr SOL für $rkuSOL und werden Sie Teil der Holder.",
          sub:"$rkuSOL-Halterkarte",
          rank:"Rangliste-Platz",
          bal:"$rkuSOL-SALDO",
          days:"TAGE GEHALTEN",
          score:"PUNKTZAHL",
          note:"Punktzahl = On-Chain-Saldo-Tage. Die gehaltenen Tage beginnen beim ersten erkannten $rkuSOL-Erwerb.",
          dl:"Karte herunterladen (PNG)",
          solscan:"Auf Solscan ansehen",
          none:"Noch kein $rkuSOL",
          hist:"Haltehistorie wird aus vergangenen Transaktionen rekonstruiert…",
          rankp:"Diese Wallet wird gegen alle Halter eingestuft…",
          rankNote:"Die Rangliste basiert auf der Holder-Punktzahl (Saldo × Tage), aus der aktualisierten Bestenliste vom",
          comm:"Community-Halterkarte, lokal in Ihrem Browser berechnet — kein offizielles Raiku-Punkteprogramm. Die Adresse wird nur an die öffentlichen Solana-RPC-Endpunkte gesendet, mit denen sich diese Seite verbindet; nichts wird gespeichert.",
          partial:"Diese Wallet hat eine sehr lange Transaktionshistorie, daher wird ihre Punktzahl aus wöchentlichen Stichproben geschätzt. Die Haltedauer ist exakt."
        },
        ja: {
          sadCta:"Rykuを悲しませないで——あなたのSOLを$rkuSOLにステークして、ホルダーの仲間入りをしましょう。",
          sub:"$rkuSOLホルダーカード",
          rank:"リーダーボード順位",
          bal:"$rkuSOL残高",
          days:"保有日数",
          score:"スコア",
          note:"スコア = オンチェーンの残高日数。保有日数は最初に検出された$rkuSOL取得から始まります。",
          dl:"カードをダウンロード（PNG）",
          solscan:"Solscanで見る",
          none:"まだ$rkuSOLがありません",
          hist:"過去のトランザクションから保有履歴を再構築中…",
          rankp:"全ホルダーに対してこのウォレットを順位付け中…",
          rankNote:"順位は保有者スコア（残高×日数）に基づき、更新されたリーダーボードから",
          comm:"コミュニティホルダーカードで、ブラウザ内でローカルに計算されます。Raiku公式ポイントプログラムではありません。アドレスはこのページが接続する公開Solana RPCエンドポイントにのみ送信され、何も保存されません。",
          partial:"このウォレットは取引履歴が非常に長いため、スコアは週間サンプルから推定されています。保有日数は正確です。"
        },
        tr: {
          sadCta:"Ryku'yu üzgün bırakmayın — SOL'unuzu $rkuSOL için stake edin ve holder'lara katılın.",
          sub:"$rkuSOL Sahip Kartı",
          rank:"liderlik sıralaması",
          bal:"$rkuSOL BAKİYESİ",
          days:"TUTULAN GÜN",
          score:"SKOR",
          note:"Skor = zincir üstü bakiye-günleri. Tutulan günler, tespit edilen ilk $rkuSOL ediniminden başlar.",
          dl:"Kartı indir (PNG)",
          solscan:"Solscan'da görüntüle",
          none:"Henüz $rkuSOL yok",
          hist:"Geçmiş işlemlerden tutma geçmişi yeniden oluşturuluyor…",
          rankp:"Bu cüzdan tüm sahiplere karşı sıralanıyor…",
          rankNote:"Sıralama, güncellenen liderlik tablosundan, sahip puanına (bakiye × gün) göredir:",
          comm:"Topluluk sahip kartı, tarayıcınızda yerel olarak hesaplanır — resmi bir Raiku puan programı değildir. Adres yalnızca bu sayfanın bağlandığı herkese açık Solana RPC uç noktalarına gönderilir; hiçbir şey saklanmaz.",
          partial:"Bu cüzdanın işlem geçmişi çok uzun olduğundan puanı haftalık örneklerden tahmin edilir. Tutma günleri kesindir."
        },
        ko: {
          sadCta:"Ryku를 슬프게 두지 마세요 — SOL을 $rkuSOL로 스테이킹하고 홀더가 되어보세요.",
          sub:"$rkuSOL 홀더 카드",
          rank:"리더보드 순위",
          bal:"$rkuSOL 잔고",
          days:"보유 일수",
          score:"점수",
          note:"점수 = 온체인 잔고일. 보유 일수는 처음 감지된 $rkuSOL 취득부터 시작됩니다.",
          dl:"카드 다운로드 (PNG)",
          solscan:"Solscan에서 보기",
          none:"아직 $rkuSOL 없음",
          hist:"과거 거래에서 보유 기록을 재구성 중…",
          rankp:"모든 홀더와 비교해 이 지갑의 순위를 매기는 중…",
          rankNote:"순위는 업데이트된 리더보드의 보유자 점수(잔액×일수) 기준입니다:",
          comm:"커뮤니티 홀더 카드로, 브라우저에서 로컬로 계산됩니다. Raiku 공식 포인트 프로그램이 아닙니다. 주소는 이 페이지가 연결하는 공개 Solana RPC 엔드포인트에만 전송되며, 아무것도 저장되지 않습니다.",
          partial:"이 지갑은 거래 기록이 매우 길어 점수를 주간 샘플로 추정합니다. 보유 일수는 정확합니다."
        },
        it: {
          sadCta:"Non lasciare Ryku triste: metti in staking i tuoi SOL per $rkuSOL e unisciti agli holder.",
          sub:"Carta detentore $rkuSOL",
          rank:"posizione in classifica",
          bal:"SALDO $rkuSOL",
          days:"GIORNI DETENUTI",
          score:"PUNTEGGIO",
          note:"Punteggio = giorni-saldo on-chain. I giorni detenuti iniziano dalla prima acquisizione di $rkuSOL rilevata.",
          dl:"Scarica la carta (PNG)",
          solscan:"Vedi su Solscan",
          none:"Ancora nessun $rkuSOL",
          hist:"Ricostruzione della storia dalle transazioni passate…",
          rankp:"Classificazione di questo portafoglio tra tutti i detentori…",
          rankNote:"La classifica è per punteggio del titolare (saldo × giorni), dalla classifica aggiornata",
          comm:"Carta detentore della community, calcolata localmente nel tuo browser — non è un programma punti ufficiale Raiku. L'indirizzo viene inviato solo agli endpoint RPC pubblici Solana a cui questa pagina si connette; nulla viene memorizzato.",
          partial:"Questo portafoglio ha una cronologia di transazioni molto lunga, quindi il suo punteggio è stimato da campioni settimanali. I giorni di detenzione sono esatti."
        },
        fil: {
          sadCta:"Huwag iwanang malungkot si Ryku — i-stake ang SOL mo para sa $rkuSOL at sumali sa mga holder.",
          sub:"$rkuSOL Holder Card",
          rank:"ranggo sa leaderboard",
          bal:"BALANSE NG $rkuSOL",
          days:"ARAW NA HAWAK",
          score:"SCORE",
          note:"Score = on-chain na balance-days. Nagsisimula ang Araw na Hawak sa unang nakitang pagkuha ng $rkuSOL.",
          dl:"I-download ang card (PNG)",
          solscan:"Tingnan sa Solscan",
          none:"Wala pang $rkuSOL",
          hist:"Binubuo muli ang kasaysayan ng paghawak mula sa mga nakaraang transaksyon…",
          rankp:"Niraranggo ang wallet na ito laban sa lahat ng holder…",
          rankNote:"Ang ranggo ay ayon sa iskor ng holder (balanse × araw), mula sa leaderboard na na-update",
          comm:"Community holder card, kinukuwenta nang lokal sa iyong browser — hindi opisyal na programa ng puntos ng Raiku. Ang address ay ipinapadala lamang sa mga pampublikong Solana RPC endpoint na kinokonekta ng pahinang ito; walang sine-save.",
          partial:"Napakalaki ng kasaysayan ng transaksyon ng wallet na ito, kaya ang iskor nito ay tinatantya mula sa lingguhang sample. Tumpak ang mga araw na hawak."
        },
        ms: {
          sadCta:"Jangan biarkan Ryku sedih — stake SOL anda untuk $rkuSOL dan sertai para pemegang.",
          sub:"Kad pemegang $rkuSOL",
          rank:"kedudukan papan pendahulu",
          bal:"BAKI $rkuSOL",
          days:"HARI DIPEGANG",
          score:"MATA",
          note:"Mata = hari-baki on-chain. Hari Dipegang bermula dari pemerolehan $rkuSOL pertama yang dikesan.",
          dl:"Muat turun kad (PNG)",
          solscan:"Lihat di Solscan",
          none:"Belum ada $rkuSOL",
          hist:"Membina semula sejarah pegangan dari transaksi lepas…",
          rankp:"Menyusun kedudukan dompet ini berbanding semua pemegang…",
          rankNote:"Kedudukan berdasarkan skor pemegang (baki × hari), daripada papan pendahulu yang dikemas kini",
          comm:"Kad pemegang komuniti, dikira secara tempatan dalam pelayar anda — bukan program mata rasmi Raiku. Alamat hanya dihantar ke endpoint RPC awam Solana yang disambungkan halaman ini; tiada apa yang disimpan.",
          partial:"Dompet ini mempunyai sejarah transaksi yang sangat panjang, jadi skornya dianggarkan daripada sampel mingguan. Hari dipegang adalah tepat.",
        },
        jv: {
          sadCta:"Aja nganti Ryku sedih — stake SOL sampeyan dadi $rkuSOL lan gabung karo para pemegang.",
          sub:"Kertu sing nyekel $rkuSOL",
          rank:"peringkat leaderboard",
          bal:"SALDO $rkuSOL",
          days:"DINA DICEKEL",
          score:"SKOR",
          note:"Skor = dina-saldo on-chain. Dina Dicekel wiwit saka akuisisi $rkuSOL pisanan sing kedeteksi.",
          dl:"Unduh kertu (PNG)",
          solscan:"Deleng ing Solscan",
          none:"Durung ana $rkuSOL",
          hist:"Nyusun maneh riwayat cekelan saka transaksi kepungkur…",
          rankp:"Ngurutake dompet iki ing antarane kabeh pemegang…",
          rankNote:"Peringkat adhedhasar skor holder (saldo × dina), saka leaderboard sing dianyari",
          comm:"Kartu pemegang komunitas, diitung lokal ing browser sampeyan — dudu program poin resmi Raiku. Alamat mung dikirim menyang endpoint RPC publik Solana sing dihubungi kaca iki; ora ana sing disimpen.",
          partial:"Dompet iki nduweni riwayat transaksi sing dawa banget, mula skore dikira-kira saka conto mingguan. Dina dicekel tetep pas.",
        },
        su: {
          sadCta:"Ulah ngantep Ryku sedih — stake SOL anjeun jadi $rkuSOL sarta gabung jeung para panyekel.",
          sub:"Kartu nu nyekel $rkuSOL",
          rank:"peringkat leaderboard",
          bal:"SALDO $rkuSOL",
          days:"POÉ DICEKEL",
          score:"SKOR",
          note:"Skor = poé-saldo on-chain. Poé Dicekel dimimitian ti akuisisi $rkuSOL munggaran anu kadetéksi.",
          dl:"Unduh kartu (PNG)",
          solscan:"Tingali di Solscan",
          none:"Can aya $rkuSOL",
          hist:"Nyusun deui riwayat cekelan ti transaksi baheula…",
          rankp:"Ngurutkeun dompét ieu di antara sadaya panyekel…",
          rankNote:"Peringkat dumasar kana skor panyekel (saldo × poé), tina leaderboard anu dianyarkeun",
          comm:"Kartu panyekel komunitas, diitung lokal dina browser anjeun — sanés program poin resmi Raiku. Alamat ngan dikirim ka endpoint RPC publik Solana anu dihubungi kaca ieu; teu aya anu disimpen.",
          partial:"Dompet ieu boga riwayat transaksi anu panjang pisan, jadi skorna dikira-kira tina sampel mingguan. Poé dicekel tetep pas.",
        },
        pa: {
          sadCta:"Ryku ਨੂੰ ਉਦਾਸ ਨਾ ਛੱਡੋ — ਆਪਣੇ SOL ਨੂੰ $rkuSOL ਲਈ ਸਟੇਕ ਕਰੋ ਅਤੇ ਹੋਲਡਰਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ।",
          sub:"$rkuSOL ਧਾਰਕ ਕਾਰਡ",
          rank:"ਲੀਡਰਬੋਰਡ ਰੈਂਕ",
          bal:"$rkuSOL ਬੈਲੇਂਸ",
          days:"ਰੱਖੇ ਗਏ ਦਿਨ",
          score:"ਸਕੋਰ",
          note:"ਸਕੋਰ = ਆਨ-ਚੇਨ ਬੈਲੇਂਸ-ਦਿਨ। ਰੱਖੇ ਗਏ ਦਿਨ ਪਹਿਲੀ ਪਤਾ ਲੱਗੀ $rkuSOL ਖਰੀਦ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।",
          dl:"ਕਾਰਡ ਡਾਊਨਲੋਡ ਕਰੋ (PNG)",
          solscan:"Solscan 'ਤੇ ਵੇਖੋ",
          none:"ਅਜੇ $rkuSOL ਨਹੀਂ ਹੈ",
          hist:"ਪਿਛਲੇ ਲੈਣ-ਦੇਣ ਤੋਂ ਹੋਲਡਿੰਗ ਇਤਿਹਾਸ ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ…",
          rankp:"ਸਾਰੇ ਹੋਲਡਰਾਂ ਵਿੱਚ ਇਸ ਵਾਲਿਟ ਦੀ ਰੈਂਕਿੰਗ ਹੋ ਰਹੀ ਹੈ…",
          rankNote:"ਰੈਂਕ ਹੋਲਡਰ ਸਕੋਰ (ਬੈਲੈਂਸ × ਦਿਨ) 'ਤੇ ਅਧਾਰਤ ਹੈ, ਅੱਪਡੇਟ ਕੀਤੇ ਲੀਡਰਬੋਰਡ ਤੋਂ",
          comm:"ਕਮਿਊਨਿਟੀ ਹੋਲਡਰ ਕਾਰਡ, ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਗਿਣਿਆ ਗਿਆ — Raiku ਦਾ ਅਧਿਕਾਰਤ ਪੁਆਇੰਟਸ ਪ੍ਰੋਗਰਾਮ ਨਹੀਂ। ਪਤਾ ਸਿਰਫ਼ ਉਹਨਾਂ ਜਨਤਕ Solana RPC ਐਂਡਪੁਆਇੰਟਾਂ ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨਾਲ ਇਹ ਪੇਜ ਜੁੜਦਾ ਹੈ; ਕੁਝ ਵੀ ਸਟੋਰ ਨਹੀਂ ਹੁੰਦਾ।",
          partial:"ਇਸ ਵਾਲਿਟ ਦਾ ਲੈਣ-ਦੇਣ ਇਤਿਹਾਸ ਬਹੁਤ ਲੰਮਾ ਹੈ, ਇਸ ਲਈ ਇਸਦਾ ਸਕੋਰ ਹਫ਼ਤਾਵਾਰੀ ਨਮੂਨਿਆਂ ਤੋਂ ਅੰਦਾਜ਼ਾ ਲਗਾਇਆ ਗਿਆ ਹੈ। ਰੱਖੇ ਗਏ ਦਿਨ ਸਹੀ ਹਨ।",
        },
        fa: {
          sadCta:"Ryku را غمگین رها نکنید — SOL خود را برای $rkuSOL استیک کنید و به نگهدارندگان بپیوندید.",
          sub:"کارت دارنده $rkuSOL",
          rank:"رتبه جدول امتیاز",
          bal:"موجودی $rkuSOL",
          days:"روزهای نگهداری",
          score:"امتیاز",
          note:"امتیاز = روزهای موجودی روی زنجیره. روزهای نگهداری از اولین خرید $rkuSOL شناسایی‌شده شروع می‌شود.",
          dl:"دانلود کارت (PNG)",
          solscan:"مشاهده در Solscan",
          none:"هنوز $rkuSOL نیست",
          hist:"در حال بازسازی تاریخچه نگهداری از تراکنش‌های گذشته…",
          rankp:"در حال رتبه‌بندی این کیف پول در میان همه نگهدارندگان…",
          rankNote:"رتبه بر اساس امتیاز نگهدارنده (موجودی × روز) است، از جدول رتبه‌بندی به‌روزشده در",
          comm:"کارت نگهدارنده جامعه، به‌صورت محلی در مرورگر شما محاسبه می‌شود — برنامه امتیاز رسمی Raiku نیست. آدرس فقط به نقاط پایانی RPC عمومی Solana که این صفحه به آن‌ها متصل می‌شود ارسال می‌شود؛ چیزی ذخیره نمی‌شود.",
          partial:"این کیف پول سابقه تراکنش بسیار طولانی دارد، بنابراین امتیاز آن از نمونه‌های هفتگی تخمین زده می‌شود. روزهای نگهداری دقیق است.",
        },
        ps: {
          sadCta:"Ryku مه خپه پرېږدئ — خپل SOL د $rkuSOL لپاره سټیک کړئ او له ساتونکو سره یوځای شئ.",
          sub:"د $rkuSOL لرونکي کارت",
          rank:"د لیډربورډ درجه",
          bal:"د $rkuSOL بیلانس",
          days:"ساتل شوې ورځې",
          score:"نمرې",
          note:"نمرې = په زنځیر کې د بیلانس ورځې. ساتل شوې ورځې له لومړي کشف شوي $rkuSOL اخیستلو څخه پیل کیږي.",
          dl:"کارت ډاونلوډ کړئ (PNG)",
          solscan:"په Solscan کې وګورئ",
          none:"تر اوسه $rkuSOL نشته",
          hist:"له تیرو معاملو څخه د ساتلو تاریخ بیا جوړیږي…",
          rankp:"دا بټوه د ټولو ساتونکو په منځ کې درجه بندي کیږي…",
          rankNote:"درجه د ساتونکي نمرو (بیلانس × ورځې) پر بنسټ ده، له تازه شوي لیډربورډ څخه",
          comm:"د ټولنې د ساتونکي کارت، ستاسو په براوزر کې په سیمه ایز ډول محاسبه کیږي — د Raiku رسمي پواینټ پروګرام نه دی. پته یوازې هغو عامه Solana RPC پای ټکو ته لیږل کیږي چې دا پاڼه ورسره نښلي؛ هیڅ نه ساتل کیږي.",
          partial:"دا والټ ډېر اوږد د لیږد تاریخ لري، نو نمري یې له اونیزو نمونو اټکل شوي دي. د ساتلو ورځې سمې دي.",
        },
        uk: {
          sadCta:"Не залишайте Ryku сумним — застейкайте свій SOL у $rkuSOL і приєднуйтесь до власників.",
          sub:"Картка власника $rkuSOL",
          rank:"місце в таблиці лідерів",
          bal:"БАЛАНС $rkuSOL",
          days:"ДНІВ УТРИМАННЯ",
          score:"БАЛ",
          note:"Бал = дні балансу в мережі. Дні утримання відлічуються від першого виявленого придбання $rkuSOL.",
          dl:"Завантажити картку (PNG)",
          solscan:"Дивитися на Solscan",
          none:"$rkuSOL ще немає",
          hist:"Відновлення історії утримання з минулих транзакцій…",
          rankp:"Ранжування цього гаманця серед усіх власників…",
          rankNote:"Рейтинг за балами власника (баланс × дні), з оновленої таблиці лідерів від",
          comm:"Картка власника спільноти, обчислюється локально у вашому браузері — це не офіційна програма балів Raiku. Адреса надсилається лише на публічні RPC Solana, до яких підключається ця сторінка; нічого не зберігається.",
          partial:"Цей гаманець має дуже довгу історію транзакцій, тому його бали оцінено за щотижневими вибірками. Дні володіння точні.",
        },
        pl: {
          sadCta:"Nie zostawiaj Ryku smutnego — zastake'uj swoje SOL na $rkuSOL i dołącz do holderów.",
          sub:"Karta posiadacza $rkuSOL",
          rank:"pozycja w rankingu",
          bal:"SALDO $rkuSOL",
          days:"DNI POSIADANIA",
          score:"WYNIK",
          note:"Wynik = dni salda on-chain. Dni posiadania liczą się od pierwszego wykrytego nabycia $rkuSOL.",
          dl:"Pobierz kartę (PNG)",
          solscan:"Zobacz na Solscan",
          none:"Brak $rkuSOL",
          hist:"Odtwarzanie historii posiadania z przeszłych transakcji…",
          rankp:"Ranking tego portfela wśród wszystkich posiadaczy…",
          rankNote:"Ranking według punktów posiadacza (saldo × dni), z zaktualizowanej tabeli liderów z",
          comm:"Karta posiadacza społeczności, obliczana lokalnie w Twojej przeglądarce — to nie jest oficjalny program punktów Raiku. Adres jest wysyłany tylko do publicznych endpointów RPC Solana, z którymi łączy się ta strona; nic nie jest zapisywane.",
          partial:"Ten portfel ma bardzo długą historię transakcji, więc jego punkty oszacowano na podstawie cotygodniowych próbek. Dni posiadania są dokładne.",
        },
        nl: {
          sadCta:"Laat Ryku niet verdrietig achter — stake je SOL voor $rkuSOL en word een holder.",
          sub:"$rkuSOL-houderskaart",
          rank:"positie op ranglijst",
          bal:"$rkuSOL-SALDO",
          days:"DAGEN IN BEZIT",
          score:"SCORE",
          note:"Score = on-chain saldodagen. Dagen in bezit begint bij de eerste gedetecteerde $rkuSOL-aankoop.",
          dl:"Kaart downloaden (PNG)",
          solscan:"Bekijk op Solscan",
          none:"Nog geen $rkuSOL",
          hist:"Bezithistorie reconstrueren uit eerdere transacties…",
          rankp:"Deze wallet rangschikken tegen alle houders…",
          rankNote:"Rangschikking op basis van holderscore (saldo × dagen), uit het bijgewerkte klassement van",
          comm:"Community-houderskaart, lokaal berekend in je browser — geen officieel puntenprogramma van Raiku. Het adres wordt alleen naar de openbare Solana-RPC-endpoints gestuurd waarmee deze pagina verbindt; er wordt niets opgeslagen.",
          partial:"Deze wallet heeft een zeer lange transactiegeschiedenis, dus de score is geschat op basis van wekelijkse steekproeven. Het aantal dagen is exact.",
        },
        ta: {
          sadCta:"Ryku-வை சோகமாக விடாதீர்கள் — உங்கள் SOL-ஐ $rkuSOL-க்கு ஸ்டேக் செய்து ஹோல்டர்களுடன் சேருங்கள்.",
          sub:"$rkuSOL வைத்திருப்பவர் அட்டை",
          rank:"லீடர்போர்டு தரவரிசை",
          bal:"$rkuSOL பேலன்ஸ்",
          days:"வைத்திருந்த நாட்கள்",
          score:"மதிப்பெண்",
          note:"மதிப்பெண் = ஆன்-செயின் பேலன்ஸ்-நாட்கள். வைத்திருந்த நாட்கள் முதல் கண்டறியப்பட்ட $rkuSOL வாங்குதலிலிருந்து தொடங்கும்.",
          dl:"அட்டையைப் பதிவிறக்கு (PNG)",
          solscan:"Solscan-இல் பார்",
          none:"இன்னும் $rkuSOL இல்லை",
          hist:"கடந்த பரிவர்த்தனைகளிலிருந்து வைத்திருப்பு வரலாற்றை மீட்டமைக்கிறது…",
          rankp:"இந்த வாலட்டை அனைத்து வைத்திருப்பவர்களுடனும் தரவரிசைப்படுத்துகிறது…",
          rankNote:"தரவரிசை வைத்திருப்பவர் மதிப்பெண்ணின் (இருப்பு × நாட்கள்) அடிப்படையில், புதுப்பிக்கப்பட்ட லீடர்போர்டில் இருந்து",
          comm:"சமூக வைத்திருப்பவர் கார்டு, உங்கள் உலாவியில் உள்ளூரில் கணக்கிடப்பட்டது — Raiku இன் அதிகாரப்பூர்வ புள்ளிகள் திட்டம் அல்ல. முகவரி இந்தப் பக்கம் இணைக்கும் பொது Solana RPC முனைகளுக்கு மட்டுமே அனுப்பப்படும்; எதுவும் சேமிக்கப்படாது.",
          partial:"இந்த வாலட்டிற்கு மிக நீண்ட பரிவர்த்தனை வரலாறு உள்ளது, எனவே அதன் மதிப்பெண் வாராந்திர மாதிரிகளிலிருந்து மதிப்பிடப்படுகிறது. வைத்திருந்த நாட்கள் துல்லியமானவை.",
        },
        te: {
          sadCta:"Rykuను బాధలో వదలకండి — మీ SOLను $rkuSOL కోసం స్టేక్ చేసి హోల్డర్లలో చేరండి.",
          sub:"$rkuSOL హోల్డర్ కార్డు",
          rank:"లీడర్‌బోర్డ్ ర్యాంక్",
          bal:"$rkuSOL బ్యాలెన్స్",
          days:"ఉంచిన రోజులు",
          score:"స్కోర్",
          note:"స్కోర్ = ఆన్-చైన్ బ్యాలెన్స్-రోజులు. ఉంచిన రోజులు మొదట గుర్తించిన $rkuSOL కొనుగోలు నుండి ప్రారంభమవుతాయి.",
          dl:"కార్డు డౌన్‌లోడ్ చేయండి (PNG)",
          solscan:"Solscan లో చూడండి",
          none:"ఇంకా $rkuSOL లేదు",
          hist:"గత లావాదేవీల నుండి హోల్డింగ్ చరిత్రను పునర్నిర్మిస్తోంది…",
          rankp:"ఈ వాలెట్‌ను అన్ని హోల్డర్లతో ర్యాంక్ చేస్తోంది…",
          rankNote:"ర్యాంక్ హోల్డర్ స్కోర్ (బ్యాలెన్స్ × రోజులు) ఆధారంగా, నవీకరించబడిన లీడర్‌బోర్డ్ నుండి",
          comm:"కమ్యూనిటీ హోల్డర్ కార్డ్, మీ బ్రౌజర్‌లో స్థానికంగా లెక్కించబడింది — Raiku అధికారిక పాయింట్ల కార్యక్రమం కాదు. చిరునామా ఈ పేజీ కనెక్ట్ అయ్యే పబ్లిక్ Solana RPC ఎండ్‌పాయింట్‌లకు మాత్రమే పంపబడుతుంది; ఏదీ నిల్వ చేయబడదు.",
          partial:"ఈ వాలెట్‌కు చాలా పొడవైన లావాదేవీ చరిత్ర ఉంది, కాబట్టి దాని స్కోర్ వారపు నమూనాల నుండి అంచనా వేయబడింది. ఉంచిన రోజులు ఖచ్చితమైనవి.",
        },
        mr: {
          sadCta:"Ryku ला दुःखी ठेवू नका — तुमचे SOL $rkuSOL साठी स्टेक करा आणि होल्डर्समध्ये सामील व्हा.",
          sub:"$rkuSOL धारक कार्ड",
          rank:"लीडरबोर्ड क्रमांक",
          bal:"$rkuSOL बॅलन्स",
          days:"ठेवलेले दिवस",
          score:"स्कोअर",
          note:"स्कोअर = ऑन-चेन बॅलन्स-दिवस. ठेवलेले दिवस पहिल्या शोधलेल्या $rkuSOL खरेदीपासून सुरू होतात.",
          dl:"कार्ड डाउनलोड करा (PNG)",
          solscan:"Solscan वर पहा",
          none:"अजून $rkuSOL नाही",
          hist:"मागील व्यवहारांवरून होल्डिंग इतिहास पुन्हा तयार करत आहे…",
          rankp:"या वॉलेटची सर्व होल्डर्समध्ये क्रमवारी लावत आहे…",
          rankNote:"रँक होल्डर स्कोअरवर (शिल्लक × दिवस) आधारित आहे, अपडेट केलेल्या लीडरबोर्डमधून",
          comm:"समुदाय होल्डर कार्ड, तुमच्या ब्राउझरमध्ये स्थानिकरित्या मोजलेले — Raiku चा अधिकृत पॉइंट्स कार्यक्रम नाही. पत्ता फक्त या पृष्ठाशी जोडल्या जाणाऱ्या सार्वजनिक Solana RPC एंडपॉइंट्सना पाठवला जातो; काहीही साठवले जात नाही.",
          partial:"या वॉलेटचा व्यवहार इतिहास खूप लांब आहे, त्यामुळे त्याचा स्कोअर साप्ताहिक नमुन्यांवरून अंदाजला आहे. ठेवलेले दिवस अचूक आहेत.",
        },
        gu: {
          sadCta:"Ryku ને ઉદાસ ન છોડો — તમારા SOL ને $rkuSOL માટે સ્ટેક કરો અને હોલ્ડર્સમાં જોડાઓ.",
          sub:"$rkuSOL ધારક કાર્ડ",
          rank:"લીડરબોર્ડ ક્રમ",
          bal:"$rkuSOL બેલેન્સ",
          days:"રાખેલા દિવસો",
          score:"સ્કોર",
          note:"સ્કોર = ઓન-ચેન બેલેન્સ-દિવસો. રાખેલા દિવસો પ્રથમ શોધાયેલી $rkuSOL ખરીદીથી શરૂ થાય છે.",
          dl:"કાર્ડ ડાઉનલોડ કરો (PNG)",
          solscan:"Solscan પર જુઓ",
          none:"હજી $rkuSOL નથી",
          hist:"ભૂતકાળના વ્યવહારોમાંથી હોલ્ડિંગ ઇતિહાસ ફરી બનાવી રહ્યું છે…",
          rankp:"આ વૉલેટને તમામ હોલ્ડર્સમાં ક્રમ આપી રહ્યું છે…",
          rankNote:"રેન્ક હોલ્ડર સ્કોર (બેલેન્સ × દિવસો) પર આધારિત છે, અપડેટ કરેલા લીડરબોર્ડમાંથી",
          comm:"સમુદાય હોલ્ડર કાર્ડ, તમારા બ્રાઉઝરમાં સ્થાનિક રીતે ગણતરી કરેલ — Raiku નો સત્તાવાર પોઇન્ટ્સ કાર્યક્રમ નથી. સરનામું ફક્ત આ પૃષ્ઠ જે જાહેર Solana RPC એન્ડપોઇન્ટ્સ સાથે જોડાય છે તેમને મોકલવામાં આવે છે; કંઈ સંગ્રહિત થતું નથી.",
          partial:"આ વૉલેટનો વ્યવહાર ઇતિહાસ ખૂબ લાંબો છે, તેથી તેનો સ્કોર સાપ્તાહિક નમૂનાઓ પરથી અંદાજવામાં આવ્યો છે. રાખેલા દિવસો ચોક્કસ છે.",
        },
        kn: {
          sadCta:"Ryku ಅನ್ನು ದುಃಖದಲ್ಲಿ ಬಿಡಬೇಡಿ — ನಿಮ್ಮ SOL ಅನ್ನು $rkuSOL ಗಾಗಿ ಸ್ಟೇಕ್ ಮಾಡಿ ಹೋಲ್ಡರ್‌ಗಳೊಂದಿಗೆ ಸೇರಿ.",
          sub:"$rkuSOL ಹೊಂದಿರುವವರ ಕಾರ್ಡ್",
          rank:"ಲೀಡರ್‌ಬೋರ್ಡ್ ಶ್ರೇಣಿ",
          bal:"$rkuSOL ಬ್ಯಾಲೆನ್ಸ್",
          days:"ಹಿಡಿದ ದಿನಗಳು",
          score:"ಸ್ಕೋರ್",
          note:"ಸ್ಕೋರ್ = ಆನ್-ಚೈನ್ ಬ್ಯಾಲೆನ್ಸ್-ದಿನಗಳು. ಹಿಡಿದ ದಿನಗಳು ಮೊದಲ ಪತ್ತೆಯಾದ $rkuSOL ಖರೀದಿಯಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
          dl:"ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (PNG)",
          solscan:"Solscan ನಲ್ಲಿ ನೋಡಿ",
          none:"ಇನ್ನೂ $rkuSOL ಇಲ್ಲ",
          hist:"ಹಿಂದಿನ ವಹಿವಾಟುಗಳಿಂದ ಹೋಲ್ಡಿಂಗ್ ಇತಿಹಾಸವನ್ನು ಪುನರ್ನಿರ್ಮಿಸುತ್ತಿದೆ…",
          rankp:"ಈ ವಾಲೆಟ್ ಅನ್ನು ಎಲ್ಲಾ ಹೋಲ್ಡರ್‌ಗಳಲ್ಲಿ ಶ್ರೇಣೀಕರಿಸುತ್ತಿದೆ…",
          rankNote:"ಶ್ರೇಣಿ ಹೋಲ್ಡರ್ ಸ್ಕೋರ್ (ಬ್ಯಾಲೆನ್ಸ್ × ದಿನಗಳು) ಆಧರಿಸಿದೆ, ನವೀಕರಿಸಿದ ಲೀಡರ್‌ಬೋರ್ಡ್‌ನಿಂದ",
          comm:"ಸಮುದಾಯ ಹೋಲ್ಡರ್ ಕಾರ್ಡ್, ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ — Raiku ನ ಅಧಿಕೃತ ಪಾಯಿಂಟ್‌ಗಳ ಕಾರ್ಯಕ್ರಮವಲ್ಲ. ವಿಳಾಸವನ್ನು ಈ ಪುಟ ಸಂಪರ್ಕಿಸುವ ಸಾರ್ವಜನಿಕ Solana RPC ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳಿಗೆ ಮಾತ್ರ ಕಳುಹಿಸಲಾಗುತ್ತದೆ; ಏನನ್ನೂ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.",
          partial:"ಈ ವಾಲೆಟ್‌ಗೆ ಬಹಳ ಉದ್ದವಾದ ವಹಿವಾಟು ಇತಿಹಾಸವಿದೆ, ಆದ್ದರಿಂದ ಅದರ ಸ್ಕೋರ್ ಅನ್ನು ವಾರದ ಮಾದರಿಗಳಿಂದ ಅಂದಾಜಿಸಲಾಗಿದೆ. ಇಟ್ಟ ದಿನಗಳು ನಿಖರವಾಗಿವೆ.",
        },
        ml: {
          sadCta:"Rykuവിനെ സങ്കടത്തിൽ വിടരുത് — നിങ്ങളുടെ SOL $rkuSOL ആയി സ്റ്റേക്ക് ചെയ്ത് ഹോൾഡർമാരോടൊപ്പം ചേരൂ.",
          sub:"$rkuSOL ഹോൾഡർ കാർഡ്",
          rank:"ലീഡർബോർഡ് റാങ്ക്",
          bal:"$rkuSOL ബാലൻസ്",
          days:"കൈവശം വെച്ച ദിവസങ്ങൾ",
          score:"സ്കോർ",
          note:"സ്കോർ = ഓൺ-ചെയിൻ ബാലൻസ്-ദിവസങ്ങൾ. കൈവശം വെച്ച ദിവസങ്ങൾ ആദ്യം കണ്ടെത്തിയ $rkuSOL വാങ്ങലിൽ നിന്ന് ആരംഭിക്കുന്നു.",
          dl:"കാർഡ് ഡൗൺലോഡ് ചെയ്യുക (PNG)",
          solscan:"Solscan-ൽ കാണുക",
          none:"ഇതുവരെ $rkuSOL ഇല്ല",
          hist:"കഴിഞ്ഞ ഇടപാടുകളിൽ നിന്ന് ഹോൾഡിംഗ് ചരിത്രം പുനർനിർമ്മിക്കുന്നു…",
          rankp:"ഈ വാലറ്റിനെ എല്ലാ ഹോൾഡർമാർക്കിടയിലും റാങ്ക് ചെയ്യുന്നു…",
          rankNote:"റാങ്ക് ഹോൾഡർ സ്കോറിനെ (ബാലൻസ് × ദിവസങ്ങൾ) അടിസ്ഥാനമാക്കിയുള്ളതാണ്, അപ്‌ഡേറ്റ് ചെയ്ത ലീഡർബോർഡിൽ നിന്ന്",
          comm:"കമ്മ്യൂണിറ്റി ഹോൾഡർ കാർഡ്, നിങ്ങളുടെ ബ്രൗസറിൽ പ്രാദേശികമായി കണക്കാക്കുന്നു — Raiku ന്റെ ഔദ്യോഗിക പോയിന്റ്സ് പ്രോഗ്രാമല്ല. വിലാസം ഈ പേജ് ബന്ധിപ്പിക്കുന്ന പൊതു Solana RPC എൻഡ്‌പോയിന്റുകളിലേക്ക് മാത്രമാണ് അയയ്ക്കുന്നത്; ഒന്നും സംഭരിക്കുന്നില്ല.",
          partial:"ഈ വാലറ്റിന് വളരെ നീണ്ട ഇടപാട് ചരിത്രമുണ്ട്, അതിനാൽ അതിന്റെ സ്കോർ പ്രതിവാര സാമ്പിളുകളിൽ നിന്ന് കണക്കാക്കുന്നു. കൈവശം വച്ച ദിവസങ്ങൾ കൃത്യമാണ്.",
        },
        he: {
          sadCta:"אל תשאירו את Ryku עצוב — עשו סטייקינג ל-SOL שלכם תמורת $rkuSOL והצטרפו למחזיקים.",
          sub:"כרטיס מחזיק $rkuSOL",
          rank:"מיקום בטבלת המובילים",
          bal:"יתרת $rkuSOL",
          days:"ימי החזקה",
          score:"ניקוד",
          note:"ניקוד = ימי יתרה בשרשרת. ימי ההחזקה מתחילים מהרכישה הראשונה של $rkuSOL שזוהתה.",
          dl:"הורדת כרטיס (PNG)",
          solscan:"צפייה ב-Solscan",
          none:"עדיין אין $rkuSOL",
          hist:"משחזר היסטוריית החזקה מעסקאות קודמות…",
          rankp:"מדרג את הארנק הזה מול כל המחזיקים…",
          rankNote:"הדירוג לפי ניקוד המחזיק (יתרה × ימים), מלוח המובילים שעודכן",
          comm:"כרטיס מחזיק קהילתי, מחושב מקומית בדפדפן שלכם — לא תוכנית נקודות רשמית של Raiku. הכתובת נשלחת רק לנקודות הקצה הציבוריות של Solana RPC שאליהן דף זה מתחבר; שום דבר לא נשמר.",
          partial:"לארנק זה היסטוריית עסקאות ארוכה מאוד, לכן הניקוד שלו מוערך מדגימות שבועיות. ימי ההחזקה מדויקים.",
        },
        el: {
          sadCta:"Μην αφήνετε τον Ryku λυπημένο — κάντε staking τα SOL σας για $rkuSOL και γίνετε κι εσείς κάτοχος.",
          sub:"Κάρτα κατόχου $rkuSOL",
          rank:"κατάταξη πίνακα",
          bal:"ΥΠΟΛΟΙΠΟ $rkuSOL",
          days:"ΗΜΕΡΕΣ ΚΑΤΟΧΗΣ",
          score:"ΒΑΘΜΟΛΟΓΙΑ",
          note:"Βαθμολογία = ημέρες υπολοίπου on-chain. Οι ημέρες κατοχής ξεκινούν από την πρώτη εντοπισμένη απόκτηση $rkuSOL.",
          dl:"Λήψη κάρτας (PNG)",
          solscan:"Προβολή στο Solscan",
          none:"Όχι ακόμη $rkuSOL",
          hist:"Ανακατασκευή ιστορικού κατοχής από προηγούμενες συναλλαγές…",
          rankp:"Κατάταξη αυτού του πορτοφολιού έναντι όλων των κατόχων…",
          rankNote:"Η κατάταξη βασίζεται στη βαθμολογία κατόχου (υπόλοιπο × ημέρες), από τον ενημερωμένο πίνακα",
          comm:"Κάρτα κατόχου κοινότητας, υπολογισμένη τοπικά στον περιηγητή σας — όχι επίσημο πρόγραμμα πόντων της Raiku. Η διεύθυνση στέλνεται μόνο στα δημόσια endpoints RPC της Solana με τα οποία συνδέεται αυτή η σελίδα· τίποτα δεν αποθηκεύεται.",
          partial:"Αυτό το πορτοφόλι έχει πολύ μεγάλο ιστορικό συναλλαγών, οπότε η βαθμολογία του εκτιμάται από εβδομαδιαία δείγματα. Οι ημέρες κατοχής είναι ακριβείς.",
        },
        sv: {
          sadCta:"Lämna inte Ryku ledsen — stakea din SOL för $rkuSOL och bli en holder.",
          sub:"$rkuSOL-innehavarkort",
          rank:"placering på topplistan",
          bal:"$rkuSOL-SALDO",
          days:"DAGAR INNEHAV",
          score:"POÄNG",
          note:"Poäng = on-chain saldoddagar. Dagar innehav börjar vid det första upptäckta $rkuSOL-förvärvet.",
          dl:"Ladda ner kort (PNG)",
          solscan:"Visa på Solscan",
          none:"Ingen $rkuSOL ännu",
          hist:"Återskapar innehavshistorik från tidigare transaktioner…",
          rankp:"Rankar den här plånboken mot alla innehavare…",
          rankNote:"Rankningen baseras på innehavarpoäng (saldo × dagar), från den uppdaterade topplistan",
          comm:"Community-innehavskort, beräknat lokalt i din webbläsare — inget officiellt poängprogram från Raiku. Adressen skickas endast till de offentliga Solana-RPC-endpoints som den här sidan ansluter till; ingenting lagras.",
          partial:"Denna plånbok har en mycket lång transaktionshistorik, så poängen uppskattas från veckovisa urval. Antalet dagar är exakt.",
        },
        nb: {
          sadCta:"Ikke la Ryku være lei seg — stake SOL-en din for $rkuSOL og bli en holder.",
          sub:"$rkuSOL-innehaverkort",
          rank:"plassering på topplisten",
          bal:"$rkuSOL-SALDO",
          days:"DAGER I BEHOLDNING",
          score:"POENG",
          note:"Poeng = on-chain saldoddager. Dager i beholdning starter ved første oppdagede $rkuSOL-anskaffelse.",
          dl:"Last ned kort (PNG)",
          solscan:"Se på Solscan",
          none:"Ingen $rkuSOL ennå",
          hist:"Gjenskaper beholdningshistorikk fra tidligere transaksjoner…",
          rankp:"Rangerer denne lommeboken mot alle innehavere…",
          rankNote:"Rangeringen er basert på innehaverpoeng (saldo × dager), fra den oppdaterte topplisten",
          comm:"Community-innehaverkort, beregnet lokalt i nettleseren din — ikke et offisielt poengprogram fra Raiku. Adressen sendes kun til de offentlige Solana-RPC-endepunktene denne siden kobler til; ingenting lagres.",
          partial:"Denne lommeboken har en svært lang transaksjonshistorikk, så poengene estimeres fra ukentlige utvalg. Antall dager er nøyaktig.",
        },
        da: {
          sadCta:"Lad ikke Ryku være ked af det — stake din SOL for $rkuSOL og bliv en holder.",
          sub:"$rkuSOL-indehaverkort",
          rank:"placering på ranglisten",
          bal:"$rkuSOL-SALDO",
          days:"DAGE I BEHOLDNING",
          score:"POINT",
          note:"Point = on-chain saldodage. Dage i beholdning starter ved første opdagede $rkuSOL-erhvervelse.",
          dl:"Download kort (PNG)",
          solscan:"Se på Solscan",
          none:"Ingen $rkuSOL endnu",
          hist:"Genopbygger beholdningshistorik fra tidligere transaktioner…",
          rankp:"Rangerer denne tegnebog mod alle indehavere…",
          rankNote:"Rangeringen er baseret på indehaverpoint (saldo × dage), fra den opdaterede topliste",
          comm:"Community-indehaverkort, beregnet lokalt i din browser — ikke et officielt pointprogram fra Raiku. Adressen sendes kun til de offentlige Solana-RPC-endepunkter, som denne side forbinder til; intet gemmes.",
          partial:"Denne tegnebog har en meget lang transaktionshistorik, så pointene estimeres fra ugentlige stikprøver. Antal dage er nøjagtigt.",
        },
        fi: {
          sadCta:"Älä jätä Rykua surulliseksi — steikkaa SOLisi $rkuSOLiksi ja liity haltijoihin.",
          sub:"$rkuSOL-haltijakortti",
          rank:"sijoitus tulostaulukossa",
          bal:"$rkuSOL-SALDO",
          days:"HALLUSSAPITOPÄIVÄT",
          score:"PISTEET",
          note:"Pisteet = on-chain saldopäivät. Hallussapitopäivät alkavat ensimmäisestä havaitusta $rkuSOL-hankinnasta.",
          dl:"Lataa kortti (PNG)",
          solscan:"Katso Solscanissa",
          none:"Ei vielä $rkuSOLia",
          hist:"Rakennetaan hallussapitohistoriaa aiemmista tapahtumista…",
          rankp:"Sijoitetaan tätä lompakkoa kaikkia haltijoita vasten…",
          rankNote:"Sijoitus perustuu haltijan pisteisiin (saldo × päivät), päivitetystä tulostaulukosta",
          comm:"Yhteisön haltijakortti, laskettu paikallisesti selaimessasi — ei Raikun virallinen pisteohjelma. Osoite lähetetään vain julkisiin Solana-RPC-päätepisteisiin, joihin tämä sivu yhdistää; mitään ei tallenneta.",
          partial:"Tällä lompakolla on erittäin pitkä tapahtumahistoria, joten pisteet arvioidaan viikoittaisista otoksista. Hallussapitopäivät ovat tarkkoja.",
        },
        cs: {
          sadCta:"Nenechávejte Ryku smutného — zastakeujte své SOL za $rkuSOL a staňte se holderem.",
          sub:"Karta držitele $rkuSOL",
          rank:"pořadí v žebříčku",
          bal:"ZŮSTATEK $rkuSOL",
          days:"DNY DRŽENÍ",
          score:"SKÓRE",
          note:"Skóre = dny zůstatku on-chain. Dny držení začínají prvním zjištěným nákupem $rkuSOL.",
          dl:"Stáhnout kartu (PNG)",
          solscan:"Zobrazit na Solscan",
          none:"Zatím žádné $rkuSOL",
          hist:"Rekonstrukce historie držení z minulých transakcí…",
          rankp:"Řazení této peněženky mezi všechny držitele…",
          rankNote:"Pořadí je podle skóre držitele (zůstatek × dny), z aktualizovaného žebříčku",
          comm:"Komunitní karta držitele, vypočítaná lokálně ve vašem prohlížeči — nejde o oficiální bodový program Raiku. Adresa se odesílá pouze na veřejné koncové body RPC Solana, ke kterým se tato stránka připojuje; nic se neukládá.",
          partial:"Tato peněženka má velmi dlouhou historii transakcí, takže její skóre je odhadnuto z týdenních vzorků. Dny držení jsou přesné.",
        },
        ro: {
          sadCta:"Nu-l lăsați pe Ryku trist — faceți staking cu SOL-ul dvs. pentru $rkuSOL și alăturați-vă deținătorilor.",
          sub:"Card de deținător $rkuSOL",
          rank:"loc în clasament",
          bal:"SOLD $rkuSOL",
          days:"ZILE DEȚINUTE",
          score:"SCOR",
          note:"Scor = zile de sold on-chain. Zilele deținute încep de la prima achiziție $rkuSOL detectată.",
          dl:"Descarcă cardul (PNG)",
          solscan:"Vezi pe Solscan",
          none:"Încă niciun $rkuSOL",
          hist:"Se reconstruiește istoricul deținerii din tranzacțiile trecute…",
          rankp:"Se clasează acest portofel printre toți deținătorii…",
          rankNote:"Clasamentul este după scorul deținătorului (sold × zile), din clasamentul actualizat",
          comm:"Card de deținător al comunității, calculat local în browserul dvs. — nu este un program oficial de puncte Raiku. Adresa este trimisă doar către endpoint-urile RPC publice Solana la care se conectează această pagină; nimic nu este stocat.",
          partial:"Acest portofel are un istoric de tranzacții foarte lung, așa că scorul său este estimat din eșantioane săptămânale. Zilele de deținere sunt exacte.",
        },
        hu: {
          sadCta:"Ne hagyja szomorúan Rykut — stake-elje SOL-ját $rkuSOL-ért, és csatlakozzon a birtokosokhoz.",
          sub:"$rkuSOL tulajdonosi kártya",
          rank:"helyezés a ranglistán",
          bal:"$rkuSOL EGYENLEG",
          days:"BIRTOKLÁSI NAPOK",
          score:"PONTSZÁM",
          note:"Pontszám = on-chain egyenlegnapok. A birtoklási napok az első észlelt $rkuSOL szerzéstől kezdődnek.",
          dl:"Kártya letöltése (PNG)",
          solscan:"Megtekintés Solscanen",
          none:"Még nincs $rkuSOL",
          hist:"Birtoklási előzmények újjáépítése a korábbi tranzakciókból…",
          rankp:"Ennek a tárcának a rangsorolása az összes birtokos között…",
          rankNote:"A helyezés a tulajdonos pontszáma (egyenleg × napok) alapján történik, a frissített ranglistáról",
          comm:"Közösségi birtokosi kártya, helyben számítva a böngészőjében — nem a Raiku hivatalos pontprogramja. A cím csak azokhoz a nyilvános Solana RPC végpontokhoz kerül, amelyekhez ez az oldal csatlakozik; semmi sem tárolódik.",
          partial:"Ennek a tárcának nagyon hosszú tranzakciós előzménye van, ezért pontszáma heti mintákból becsült. A tartási napok pontosak.",
        },
        bg: {
          sadCta:"Не оставяйте Ryku тъжен — стейкнете своя SOL за $rkuSOL и се присъединете към притежателите.",
          sub:"Карта на притежател $rkuSOL",
          rank:"място в класацията",
          bal:"БАЛАНС $rkuSOL",
          days:"ДНИ ПРИТЕЖАНИЕ",
          score:"ТОЧКИ",
          note:"Точки = дни на баланс on-chain. Дните на притежание започват от първото открито придобиване на $rkuSOL.",
          dl:"Изтегли карта (PNG)",
          solscan:"Виж в Solscan",
          none:"Все още няма $rkuSOL",
          hist:"Възстановяване на историята на притежание от минали транзакции…",
          rankp:"Класиране на този портфейл сред всички притежатели…",
          rankNote:"Класирането е по точки на притежателя (баланс × дни), от актуализираната класация",
          comm:"Карта на притежател от общността, изчислена локално във вашия браузър — не е официална програма за точки на Raiku. Адресът се изпраща само до публичните RPC крайни точки на Solana, към които тази страница се свързва; нищо не се съхранява.",
          partial:"Този портфейл има много дълга история на транзакциите, затова точките му са оценени от седмични извадки. Дните на държане са точни.",
        },
        sr: {
          sadCta:"Не остављајте Ryku тужног — стејкујте свој SOL за $rkuSOL и придружите се поседницима.",
          sub:"Картица власника $rkuSOL",
          rank:"место на листи",
          bal:"САЛДО $rkuSOL",
          days:"ДАНИ ПОСЕДОВАЊА",
          score:"БОДОВИ",
          note:"Бодови = дани салда on-chain. Дани поседовања почињу од првог откривеног стицања $rkuSOL.",
          dl:"Преузми картицу (PNG)",
          solscan:"Погледај на Solscan",
          none:"Још нема $rkuSOL",
          hist:"Реконструкција историје поседовања из прошлих трансакција…",
          rankp:"Рангирање овог новчаника међу свим поседницима…",
          rankNote:"Ранг је према поенима држаоца (стање × дани), из ажуриране табеле",
          comm:"Картица поседника заједнице, израчуната локално у вашем прегледачу — није званичан програм бодова Raiku. Адреса се шаље само јавним RPC крајњим тачкама Solana са којима се ова страница повезује; ништа се не чува.",
          partial:"Овај новчаник има веома дугу историју трансакција, па су његови поени процењени из недељних узорака. Дани држања су тачни.",
        },
        hr: {
          sadCta:"Ne ostavljajte Ryku tužnog — stakeajte svoj SOL za $rkuSOL i pridružite se posjednicima.",
          sub:"Kartica vlasnika $rkuSOL",
          rank:"mjesto na ljestvici",
          bal:"SALDO $rkuSOL",
          days:"DANI POSJEDOVANJA",
          score:"BODOVI",
          note:"Bodovi = dani salda on-chain. Dani posjedovanja počinju od prvog otkrivenog stjecanja $rkuSOL.",
          dl:"Preuzmi karticu (PNG)",
          solscan:"Pogledaj na Solscan",
          none:"Još nema $rkuSOL",
          hist:"Rekonstrukcija povijesti posjedovanja iz prošlih transakcija…",
          rankp:"Rangiranje ovog novčanika među svim posjednicima…",
          rankNote:"Poredak je prema bodovima vlasnika (stanje × dani), iz ažurirane ljestvice",
          comm:"Kartica posjednika zajednice, izračunata lokalno u vašem pregledniku — nije službeni program bodova Raiku. Adresa se šalje samo javnim RPC krajnjim točkama Solana s kojima se ova stranica povezuje; ništa se ne pohranjuje.",
          partial:"Ovaj novčanik ima vrlo dugu povijest transakcija, pa su njegovi bodovi procijenjeni iz tjednih uzoraka. Dani držanja su točni.",
        },
        my: {
          sadCta:"Ryku ကို ဝမ်းနည်းစွာ မထားခဲ့ပါနှင့် — သင့် SOL ကို $rkuSOL အတွက် stake လုပ်ပြီး ကိုင်ဆောင်သူများနှင့် ပူးပေါင်းပါ။",
          sub:"$rkuSOL ကိုင်ထားသူကတ်",
          rank:"leaderboard အဆင့်",
          bal:"$rkuSOL လက်ကျန်",
          days:"ကိုင်ဆောင်ထားသော ရက်များ",
          score:"အမှတ်",
          note:"အမှတ် = on-chain လက်ကျန်-ရက်များ။ ကိုင်ဆောင်ထားသော ရက်များသည် ပထမဆုံးတွေ့ရှိသော $rkuSOL ဝယ်ယူမှုမှ စတင်သည်။",
          dl:"ကတ်ဒေါင်းလုဒ်လုပ်ရန် (PNG)",
          solscan:"Solscan တွင် ကြည့်ရန်",
          none:"$rkuSOL မရှိသေးပါ",
          hist:"ယခင်ငွေလွှဲမှုများမှ ကိုင်ဆောင်မှုမှတ်တမ်းကို ပြန်လည်တည်ဆောက်နေသည်…",
          rankp:"ဤပိုက်ဆံအိတ်ကို ကိုင်ဆောင်သူအားလုံးနှင့် အဆင့်သတ်မှတ်နေသည်…",
          rankNote:"အဆင့်သည် ကိုင်ဆောင်သူ ရမှတ် (လက်ကျန် × ရက်များ) အပေါ် အခြေခံပြီး အပ်ဒိတ်လုပ်ထားသော ဦးဆောင်စာရင်းမှ",
          comm:"အသိုင်းအဝိုင်း ကိုင်ဆောင်သူကတ်၊ သင့်ဘရောက်ဇာတွင် ဒေသခံအဖြစ် တွက်ချက်ထားသည် — Raiku ၏ တရားဝင် points အစီအစဉ်မဟုတ်ပါ။ လိပ်စာကို ဤစာမျက်နှာ ချိတ်ဆက်သည့် အများပြည်သူ Solana RPC endpoint များသို့သာ ပို့သည်; မည်သည့်အရာမှ သိမ်းဆည်းထားခြင်းမရှိပါ။",
          partial:"ဤပိုက်ဆံအိတ်တွင် အလွန်ရှည်လျားသော အရောင်းအဝယ် မှတ်တမ်းရှိသောကြောင့် ၎င်း၏ ရမှတ်ကို အပတ်စဉ် နမူနာများမှ ခန့်မှန်းထားသည်။ ကိုင်ဆောင်ထားသော ရက်များ တိကျသည်။",
        },
        km: {
          sadCta:"កុំទុក Ryku ឱ្យសោកសៅ — stake SOL របស់អ្នកសម្រាប់ $rkuSOL ហើយចូលរួមជាមួយអ្នកកាន់។",
          sub:"កាតអ្នកកាន់ $rkuSOL",
          rank:"ចំណាត់ថ្នាក់តារាងនាំមុខ",
          bal:"សមតុល្យ $rkuSOL",
          days:"ថ្ងៃដែលបានកាន់",
          score:"ពិន្ទុ",
          note:"ពិន្ទុ = ថ្ងៃសមតុល្យ on-chain។ ថ្ងៃដែលបានកាន់ចាប់ផ្តើមពីការទិញ $rkuSOL ដំបូងដែលបានរកឃើញ។",
          dl:"ទាញយកកាត (PNG)",
          solscan:"មើលនៅ Solscan",
          none:"មិនទាន់មាន $rkuSOL ទេ",
          hist:"កំពុងសាងសង់ប្រវត្តិការកាន់ឡើងវិញពីប្រតិបត្តិការអតីតកាល…",
          rankp:"កំពុងចាត់ថ្នាក់កាបូបនេះទល់នឹងអ្នកកាន់ទាំងអស់…",
          rankNote:"ចំណាត់ថ្នាក់ផ្អែកលើពិន្ទុអ្នកកាន់ (សមតុល្យ × ថ្ងៃ) ពីតារាងនាំមុខដែលបានធ្វើបច្ចុប្បន្នភាព",
          comm:"កាតអ្នកកាន់សហគមន៍ គណនាក្នុងស្រុកក្នុងកម្មវិធីរុករករបស់អ្នក — មិនមែនជាកម្មវិធីពិន្ទុផ្លូវការរបស់ Raiku ទេ។ អាសយដ្ឋានត្រូវបានផ្ញើតែទៅចំណុចបញ្ចប់ RPC សាធារណៈរបស់ Solana ដែលទំព័រនេះភ្ជាប់ទៅ; គ្មានអ្វីត្រូវបានរក្សាទុកទេ។",
          partial:"កាបូបនេះមានប្រវត្តិប្រតិបត្តិការវែងណាស់ ដូច្នេះពិន្ទុរបស់វាត្រូវបានប៉ាន់ស្មានពីគំរូប្រចាំសប្តាហ៍។ ថ្ងៃកាន់គឺត្រឹមត្រូវ។",
        },
        ne: {
          sadCta:"Ryku लाई दुःखी नछोड्नुहोस् — आफ्नो SOL $rkuSOL का लागि स्टेक गर्नुहोस् र होल्डरहरूसँग जोडिनुहोस्।",
          sub:"$rkuSOL होल्डर कार्ड",
          rank:"लिडरबोर्ड श्रेणी",
          bal:"$rkuSOL ब्यालेन्स",
          days:"राखिएका दिनहरू",
          score:"स्कोर",
          note:"स्कोर = अन-चेन ब्यालेन्स-दिनहरू। राखिएका दिनहरू पहिलो पत्ता लागेको $rkuSOL खरिदबाट सुरु हुन्छन्।",
          dl:"कार्ड डाउनलोड गर्नुहोस् (PNG)",
          solscan:"Solscan मा हेर्नुहोस्",
          none:"अहिलेसम्म $rkuSOL छैन",
          hist:"विगतका कारोबारहरूबाट होल्डिङ इतिहास पुनर्निर्माण गरिँदै छ…",
          rankp:"यो वालेटलाई सबै होल्डरहरूसँग श्रेणीबद्ध गरिँदै छ…",
          rankNote:"र्‍याङ्क होल्डर स्कोर (ब्यालेन्स × दिनहरू) मा आधारित छ, अपडेट गरिएको लिडरबोर्डबाट",
          comm:"समुदाय होल्डर कार्ड, तपाईंको ब्राउजरमा स्थानीय रूपमा गणना गरिएको — Raiku को आधिकारिक पोइन्ट कार्यक्रम होइन। ठेगाना यस पृष्ठले जडान गर्ने सार्वजनिक Solana RPC एन्डपोइन्टहरूमा मात्र पठाइन्छ; केही भण्डारण हुँदैन।",
          partial:"यो वालेटको कारोबार इतिहास धेरै लामो छ, त्यसैले यसको स्कोर साप्ताहिक नमूनाहरूबाट अनुमान गरिएको छ। राखिएका दिनहरू सही छन्।",
        },
        si: {
          sadCta:"Ryku දුකින් තබන්න එපා — ඔබේ SOL $rkuSOL සඳහා stake කර දරන්නන් හා එක්වන්න.",
          sub:"$rkuSOL දරන්නාගේ කාඩ්පත",
          rank:"ප්‍රමුඛ පුවරු ශ්‍රේණිය",
          bal:"$rkuSOL ශේෂය",
          days:"දරන ලද දින",
          score:"ලකුණු",
          note:"ලකුණු = on-chain ශේෂ-දින. දරන ලද දින පළමුවෙන් හඳුනාගත් $rkuSOL අත්පත් කර ගැනීමෙන් ආරම්භ වේ.",
          dl:"කාඩ්පත බාගත කරන්න (PNG)",
          solscan:"Solscan හි බලන්න",
          none:"තවම $rkuSOL නැත",
          hist:"අතීත ගනුදෙනු වලින් දැරීමේ ඉතිහාසය ප්‍රතිනිර්මාණය කරමින්…",
          rankp:"මෙම පසුම්බිය සියලුම දරන්නන් අතර ශ්‍රේණිගත කරමින්…",
          rankNote:"ශ්‍රේණිය හිමිකරු ලකුණු (ශේෂය × දින) මත පදනම් වේ, යාවත්කාලීන කළ ලීඩර්බෝඩ් එකෙන්",
          comm:"ප්‍රජා දරන්නාගේ කාඩ්පත, ඔබේ බ්‍රවුසරයේ දේශීයව ගණනය කර ඇත — Raiku හි නිල points වැඩසටහන නොවේ. ලිපිනය යවනු ලබන්නේ මෙම පිටුව සම්බන්ධ වන පොදු Solana RPC endpoints වෙත පමණි; කිසිවක් ගබඩා නොවේ.",
          partial:"මෙම පසුම්බියට ඉතා දිගු ගනුදෙනු ඉතිහාසයක් ඇති බැවින් එහි ලකුණු සතිපතා සාම්පල වලින් ඇස්තමේන්තු කර ඇත. තබාගත් දින නිවැරදියි.",
        },
        kk: {
          sadCta:"Ryku-ді мұңайтып қалдырмаңыз — SOL-ыңызды $rkuSOL үшін стейк жасап, ұстаушыларға қосылыңыз.",
          sub:"$rkuSOL ұстаушы картасы",
          rank:"көшбасшылар тақтасындағы орын",
          bal:"$rkuSOL БАЛАНСЫ",
          days:"ҰСТАЛҒАН КҮНДЕР",
          score:"ҰПАЙ",
          note:"Ұпай = on-chain баланс күндері. Ұсталған күндер алғаш анықталған $rkuSOL сатып алудан басталады.",
          dl:"Картаны жүктеу (PNG)",
          solscan:"Solscan-да көру",
          none:"Әлі $rkuSOL жоқ",
          hist:"Өткен транзакциялардан ұстау тарихы қалпына келтірілуде…",
          rankp:"Бұл әмиян барлық ұстаушылар арасында бағалануда…",
          rankNote:"Рейтинг ұстаушы ұпайы (баланс × күндер) бойынша, жаңартылған көшбасшылар кестесінен",
          comm:"Қауымдастық ұстаушы картасы, браузеріңізде жергілікті есептелген — Raiku ресми ұпай бағдарламасы емес. Мекенжай тек осы бет қосылатын жалпы Solana RPC нүктелеріне жіберіледі; ештеңе сақталмайды.",
          partial:"Бұл әмиянның транзакциялар тарихы өте ұзын, сондықтан оның ұпайы апталық үлгілерден бағаланады. Ұстаған күндер дәл.",
        },
        uz: {
          sadCta:"Ryku'ni xafa qoldirmang — SOL'ingizni $rkuSOL uchun stake qiling va ushlovchilarga qo'shiling.",
          sub:"$rkuSOL ushlab turuvchi kartasi",
          rank:"yetakchilar jadvalidagi o'rin",
          bal:"$rkuSOL BALANSI",
          days:"USHLANGAN KUNLAR",
          score:"BALL",
          note:"Ball = on-chain balans kunlari. Ushlangan kunlar birinchi aniqlangan $rkuSOL xarididan boshlanadi.",
          dl:"Kartani yuklab olish (PNG)",
          solscan:"Solscan'da ko'rish",
          none:"Hali $rkuSOL yo'q",
          hist:"O'tgan tranzaksiyalardan ushlash tarixi qayta tiklanmoqda…",
          rankp:"Bu hamyon barcha ushlovchilar orasida baholanmoqda…",
          rankNote:"Reyting egasi ballari (balans × kunlar) bo'yicha, yangilangan yetakchilar jadvalidan",
          comm:"Hamjamiyat ushlovchi kartasi, brauzeringizda mahalliy hisoblangan — Raiku rasmiy ballar dasturi emas. Manzil faqat ushbu sahifa ulanadigan umumiy Solana RPC nuqtalariga yuboriladi; hech narsa saqlanmaydi.",
          partial:"Bu hamyonning tranzaksiyalar tarixi juda uzun, shuning uchun uning ballari haftalik namunalardan taxmin qilinadi. Ushlab turgan kunlar aniq.",
        },
        az: {
          sadCta:"Ryku-nu kədərli qoymayın — SOL-unuzu $rkuSOL üçün stake edin və saxlayıcılara qoşulun.",
          sub:"$rkuSOL sahib kartı",
          rank:"liderlər cədvəlindəki yer",
          bal:"$rkuSOL BALANSI",
          days:"SAXLANILAN GÜNLƏR",
          score:"XAL",
          note:"Xal = on-chain balans günləri. Saxlanılan günlər ilk aşkar edilən $rkuSOL alışından başlayır.",
          dl:"Kartı yüklə (PNG)",
          solscan:"Solscan-da bax",
          none:"Hələ $rkuSOL yoxdur",
          hist:"Keçmiş əməliyyatlardan saxlama tarixçəsi bərpa olunur…",
          rankp:"Bu pul kisəsi bütün saxlayıcılar arasında qiymətləndirilir…",
          rankNote:"Reytinq sahibinin xalına (balans × günlər) görədir, yenilənmiş liderlər cədvəlindən",
          comm:"İcma saxlayıcı kartı, brauzerinizdə yerli hesablanır — Raiku-nun rəsmi xal proqramı deyil. Ünvan yalnız bu səhifənin qoşulduğu ictimai Solana RPC nöqtələrinə göndərilir; heç nə saxlanılmır.",
          partial:"Bu cüzdanın əməliyyat tarixi çox uzundur, ona görə xalları həftəlik nümunələrdən təxmin edilir. Saxlama günləri dəqiqdir.",
        },
        ka: {
          sadCta:"ნუ დატოვებთ Ryku-ს მოწყენილს — დაასტეიკეთ თქვენი SOL $rkuSOL-ისთვის და შეუერთდით მფლობელებს.",
          sub:"$rkuSOL მფლობელის ბარათი",
          rank:"ადგილი ლიდერთა ცხრილში",
          bal:"$rkuSOL ბალანსი",
          days:"დაკავების დღეები",
          score:"ქულა",
          note:"ქულა = on-chain ბალანსის დღეები. დაკავების დღეები იწყება პირველი გამოვლენილი $rkuSOL შეძენიდან.",
          dl:"ბარათის ჩამოტვირთვა (PNG)",
          solscan:"ნახვა Solscan-ზე",
          none:"ჯერ არ არის $rkuSOL",
          hist:"დაკავების ისტორია აღდგება წარსული ტრანზაქციებიდან…",
          rankp:"ეს საფულე ფასდება ყველა მფლობელს შორის…",
          rankNote:"რეიტინგი მფლობელის ქულითაა (ბალანსი × დღეები), განახლებული ლიდერბორდიდან",
          comm:"საზოგადოების მფლობელის ბარათი, გამოთვლილი ლოკალურად თქვენს ბრაუზერში — არ არის Raiku-ს ოფიციალური ქულების პროგრამა. მისამართი იგზავნება მხოლოდ იმ საჯარო Solana RPC წერტილებში, რომლებსაც ეს გვერდი უერთდება; არაფერი ინახება.",
          partial:"ამ საფულეს ძალიან გრძელი ტრანზაქციების ისტორია აქვს, ამიტომ მისი ქულა ყოველკვირეული ნიმუშებიდან ფასდება. ფლობის დღეები ზუსტია.",
        },
        hy: {
          sadCta:"Մի թողեք Ryku-ին տխուր — stake արեք ձեր SOL-ը $rkuSOL-ի համար և միացեք պահողներին։",
          sub:"$rkuSOL պահողի քարտ",
          rank:"տեղ առաջատարների ցանկում",
          bal:"$rkuSOL ՄՆԱՑՈՐԴ",
          days:"ՊԱՀՄԱՆ ՕՐԵՐ",
          score:"ՄԻԱՎՈՐ",
          note:"Միավոր = on-chain մնացորդի օրեր։ Պահման օրերը սկսվում են առաջին հայտնաբերված $rkuSOL ձեռքբերումից։",
          dl:"Ներբեռնել քարտը (PNG)",
          solscan:"Դիտել Solscan-ում",
          none:"Դեռ $rkuSOL չկա",
          hist:"Պահման պատմությունը վերականգնվում է անցյալ գործարքներից…",
          rankp:"Այս դրամապանակը դասակարգվում է բոլոր պահողների մեջ…",
          rankNote:"Վարկանիշը ըստ տիրոջ միավորների (մնացորդ × օրեր), թարմացված առաջատարների աղյուսակից",
          comm:"Համայնքի պահողի քարտ, հաշվարկված տեղականորեն ձեր դիտարկիչում — ոչ Raiku-ի պաշտոնական միավորների ծրագիր։ Հասցեն ուղարկվում է միայն այն հանրային Solana RPC կետերին, որոնց միանում է այս էջը; ոչինչ չի պահվում։",
          partial:"Այս դրամապանակը շատ երկար գործարքների պատմություն ունի, ուստի նրա միավորները գնահատվում են շաբաթական նմուշներից։ Պահման օրերը ճշգրիտ են։",
        },
        ku: {
          sadCta:"Ryku xemgîn nehêlin — SOL-a xwe ji bo $rkuSOL stake bikin û tevlî girtiyan bibin.",
          sub:"Karta xwediyê $rkuSOL",
          rank:"rêza tabloya pêşengiyê",
          bal:"BALANSA $rkuSOL",
          days:"ROJÊN GIRTINÊ",
          score:"XAL",
          note:"Xal = rojên balansa on-chain. Rojên girtinê ji kirîna $rkuSOL ya yekem a hatî dîtin dest pê dikin.",
          dl:"Kartê dakêşe (PNG)",
          solscan:"Li Solscan bibîne",
          none:"Hê $rkuSOL tune",
          hist:"Dîroka girtinê ji danûstandinên berê tê nûvekirin…",
          rankp:"Ev berîk di nav hemû girtiyan de tê rêzkirin…",
          rankNote:"Rêzkirin li gorî xalên xwedî (balans × roj) ye, ji tabloya pêşengên nûvekirî",
          comm:"Karta girtiya civakê, di geroka we de bi herêmî tê hesibandin — ne bernameya xalan a fermî ya Raiku ye. Navnîşan tenê ji xalên RPC yên giştî yên Solana re tê şandin ku ev rûpel pê ve girêdayî ye; ti tişt nayê hilanîn.",
          partial:"Vê berîkê dîrokeke danûstandinê ya pir dirêj heye, ji ber vê yekê xalên wê ji nimûneyên heftane têne texmînkirin. Rojên girtinê rast in.",
        },
        ig: {
          sadCta:"Ahapụla Ryku n'obi mwute — stake SOL gị maka $rkuSOL ma sonye ndị ji ya.",
          sub:"Kaadị onye na-ejide $rkuSOL",
          rank:"ọkwa leaderboard",
          bal:"NGUZOZI $rkuSOL",
          days:"ỤBỌCHỊ EJIDERE",
          score:"ISI",
          note:"Isi = ụbọchị nguzozi on-chain. Ụbọchị ejidere na-amalite site na nnweta $rkuSOL mbụ achọpụtara.",
          dl:"Budata kaadị (PNG)",
          solscan:"Lee na Solscan",
          none:"Enweghị $rkuSOL ma",
          hist:"Na-ewughachi akụkọ njide site na azụmahịa gara aga…",
          rankp:"Na-edobe obere akpa a n'etiti ndị niile ji ya…",
          rankNote:"Ọkwa dabere na akara onye nwe (nguzozi × ụbọchị), site na bọọdụ ndị isi emelitere",
          comm:"Kaadị onye ji obodo, a na-agbakọ ya na mpaghara na ihe nchọgharị gị — ọ bụghị mmemme isi gọọmentị nke Raiku. A na-eziga adreesị ahụ naanị na njedebe Solana RPC ọha nke ibe a na-ejikọ; ọ dịghị ihe a na-echekwa.",
          partial:"Obere akpa a nwere akụkọ azụmahịa dị ogologo nke ukwuu, yabụ a na-eme atụmatụ akara ya site na ihe nlele kwa izu. Ụbọchị ejidere ziri ezi.",
        },
        so: {
          sadCta:"Ha ka tagin Ryku oo murugaysan — stake SOL-kaaga si aad u hesho $rkuSOL oo ku biir haystayaasha.",
          sub:"Kaarka hayaha $rkuSOL",
          rank:"kaalinta liiska hoggaaminta",
          bal:"HADHAAGA $rkuSOL",
          days:"MAALMAHA LA HAYSTO",
          score:"DHIBCO",
          note:"Dhibco = maalmo hadhaag on-chain. Maalmaha la haysto waxay ka bilowdaan iibsashadii $rkuSOL ee ugu horreysay ee la ogaaday.",
          dl:"Soo dejiso kaarka (PNG)",
          solscan:"Ku arag Solscan",
          none:"Weli ma jiro $rkuSOL",
          hist:"Waxaa dib loo dhisayaa taariikhda haynta macaamiladii hore…",
          rankp:"Boorsadan waxaa la kala saarayaa dhammaan haystayaasha…",
          rankNote:"Darajada waxay ku salaysan tahay dhibcaha milkiilaha (hadhaaga × maalmaha), oo ka yimid looxa hoggaamiyayaasha ee la cusbooneysiiyay",
          comm:"Kaarka haystaha bulshada, oo lagu xisaabiyay gudaha browser-kaaga — ma aha barnaamij dhibco rasmi ah oo Raiku. Cinwaanka waxaa loo diraa oo keliya meelaha RPC guud ee Solana ee boggan ku xidho; waxba lama kaydin.",
          partial:"Boorsadan waxay leedahay taariikh macaamil aad u dheer, sidaas darteed dhibcaheeda waxaa lagu qiyaasaa muunado toddobaadle ah. Maalmaha la haysto waa sax.",
        },
        mg: {
          sadCta:"Aza avela halahelo i Ryku — stakeo ny SOL-nao ho $rkuSOL ary midira amin'ny mpitazona.",
          sub:"Karta mpihazona $rkuSOL",
          rank:"laharana amin'ny tabilao",
          bal:"FIFANDANJANA $rkuSOL",
          days:"ANDRO VOATAZONA",
          score:"ISA",
          note:"Isa = andro fifandanjana on-chain. Ny andro voatazona dia manomboka amin'ny fividianana $rkuSOL voalohany hita.",
          dl:"Ampidino ny karta (PNG)",
          solscan:"Jereo ao amin'ny Solscan",
          none:"Tsy misy $rkuSOL hatreto",
          hist:"Manangana indray ny tantaran'ny fitazonana avy amin'ny fifanakalozana lasa…",
          rankp:"Mametraka ity poketra ity amin'ny mpitazona rehetra…",
          rankNote:"Ny laharana dia araka ny isa ny tompony (sisa × andro), avy amin'ny tabilao mpitarika nohavaozina",
          comm:"Karatra mpitazona fiarahamonina, kajiana eo an-toerana ao amin'ny navigateur-nao — tsy programa isa ofisialin'i Raiku. Ny adiresy dia alefa any amin'ny toerana RPC Solana ampahibemaso ihany izay ifandraisan'ity pejy ity; tsy misy voatahiry.",
          partial:"Ity poketra ity dia manana tantaran'ny fifanakalozana lava dia lava, ka ny isany dia tombanana avy amin'ny santionany isan-kerinandro. Marina ny andro nitazonana.",
        },
        ht: {
          sadCta:"Pa kite Ryku tris — stake SOL ou pou $rkuSOL epi antre nan detantè yo.",
          sub:"Kat moun ki kenbe $rkuSOL",
          rank:"ran nan tablo lidè a",
          bal:"BALANS $rkuSOL",
          days:"JOU KENBE",
          score:"PWEN",
          note:"Pwen = jou balans on-chain. Jou kenbe kòmanse depi premye acha $rkuSOL yo detekte.",
          dl:"Telechaje kat (PNG)",
          solscan:"Gade sou Solscan",
          none:"Pokò gen $rkuSOL",
          hist:"Rekonstwi istwa kenbe a apati tranzaksyon pase yo…",
          rankp:"Klase bous sa a kont tout detantè yo…",
          rankNote:"Klasman an baze sou pwen detantè a (balans × jou), nan tablo lidè ki ajou",
          comm:"Kat detantè kominote a, kalkile lokalman nan navigatè w — se pa pwogram pwen ofisyèl Raiku. Adrès la voye sèlman nan pwen final RPC piblik Solana paj sa a konekte yo; anyen pa estoke.",
          partial:"Bous sa a gen yon istwa tranzaksyon ki trè long, kidonk pwen li yo estime apati echantiyon chak semèn. Jou yo kenbe yo egzat.",
        },
        ca: {
          sadCta:"No deixis en Ryku trist: fes staking del teu SOL per $rkuSOL i uneix-te als titulars.",
          sub:"Targeta de titular $rkuSOL",
          rank:"posició a la classificació",
          bal:"SALDO $rkuSOL",
          days:"DIES EN POSSESSIÓ",
          score:"PUNTUACIÓ",
          note:"Puntuació = dies de saldo on-chain. Els dies en possessió comencen des de la primera adquisició de $rkuSOL detectada.",
          dl:"Descarrega la targeta (PNG)",
          solscan:"Veure a Solscan",
          none:"Encara no hi ha $rkuSOL",
          hist:"S'està reconstruint l'historial de possessió a partir de transaccions passades…",
          rankp:"S'està classificant aquesta cartera entre tots els titulars…",
          rankNote:"La classificació és per puntuació del titular (saldo × dies), de la taula actualitzada",
          comm:"Targeta de titular de la comunitat, calculada localment al vostre navegador — no és un programa oficial de punts de Raiku. L'adreça només s'envia als punts finals RPC públics de Solana als quals es connecta aquesta pàgina; no s'emmagatzema res.",
          partial:"Aquesta cartera té un historial de transaccions molt llarg, així que la seva puntuació s'estima a partir de mostres setmanals. Els dies de tinença són exactes.",
        },

      };

      var lastWallet = null;
      var pendingXUser = "";
      var inFlight = false;

      function wdict() { return WI18N[curLang] || WI18N.en; }
      function cdict() { return CARD_I18N[curLang] || CARD_I18N.en; }

      function applyWalletLang() {
        if (!document.getElementById("wAddr")) return;
        var w = wdict();
        var els = document.querySelectorAll("[data-wi18n]");
        for (var i = 0; i < els.length; i++) {
          var k = els[i].getAttribute("data-wi18n");
          if (w[k]) setTkText(els[i], w[k]);
        }
        document.getElementById("wAddr").setAttribute("placeholder", w.walletPlaceholder);
        document.getElementById("wX").setAttribute("placeholder", w.xPlaceholder || WI18N.en.xPlaceholder);
        var c = cdict();
        setTkText(document.getElementById("hcSub"), c.sub);
        setTkText(document.getElementById("hcRankLab"), c.rank);
        setTkText(document.getElementById("hcBalLab"), c.bal);
        setTkText(document.getElementById("hcDaysLab"), c.days);
        setTkText(document.getElementById("hcScoreLab"), c.score);
        setTkText(document.getElementById("hcBlackLab"), c.black || CARD_I18N.en.black);
        setTkText(document.getElementById("hcScoreNote"), c.note);
        setTkText(document.getElementById("hcDownload"), c.dl);
        setTkText(document.getElementById("hcCopy"), c.copyLink || CARD_I18N.en.copyLink);
        setTkText(document.getElementById("hcSolscan"), c.solscan);
        if (lastWallet) { renderWalletResult(); renderCard(); }
      }

      /* ——— Strict address validation ———
         A Solana address is base58 and must decode to exactly 32 bytes.
         Anything else is rejected before any network call is made. */
      var B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
      function b58decode(str) {
        var bytes = [0];
        for (var i = 0; i < str.length; i++) {
          var idx = B58.indexOf(str[i]);
          if (idx < 0) return null;
          var carry = idx;
          for (var j = 0; j < bytes.length; j++) {
            carry += bytes[j] * 58;
            bytes[j] = carry & 255;
            carry >>= 8;
          }
          while (carry > 0) { bytes.push(carry & 255); carry >>= 8; }
        }
        for (var k = 0; k < str.length && str[k] === "1"; k++) bytes.push(0);
        return bytes.reverse();
      }
      function isValidSolanaAddress(a) {
        if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a)) return false;
        var d = b58decode(a);
        return !!d && d.length === 32;
      }
      function shortAddr(a) { return a.slice(0, 4) + "…" + a.slice(-4); }
      function maskAddr(a) { return a.slice(0, 6) + "…" + a.slice(-6); }

      /* ——— Solana Name Service (.sol) ———
         Name resolution via the public SNS SDK proxy (CORS-open).
         A typed .sol name is resolved to its owner address, which
         must still pass the strict address check above before any
         chain lookup runs. The reverse lookup (address → .sol
         name) is best-effort decoration for the holder card and
         never blocks or breaks a wallet check. */
      var SNS_PROXY = "https://sdk-proxy.sns.id";
      function snsFetch(path) {
        var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 10000) : null;
        return fetch(SNS_PROXY + path, { signal: ctrl ? ctrl.signal : undefined })
          .then(function (r) {
            if (timer) clearTimeout(timer);
            if (!r.ok) throw new Error("http");
            return r.json();
          })
          .catch(function (e) { if (timer) clearTimeout(timer); throw e; });
      }
      function snsResolve(name) {
        return snsFetch("/resolve/" + encodeURIComponent(name))
          .then(function (j) {
            if (j && j.s === "ok" && typeof j.result === "string" && isValidSolanaAddress(j.result)) return j.result;
            return null;
          })
          .catch(function () { return null; });
      }
      function fetchSnsName(addr) {
        snsFetch("/domains/" + addr)
          .then(function (j) {
            if (!lastWallet || lastWallet.addr !== addr || lastWallet.sns) return;
            if (!j || j.s !== "ok" || !Array.isArray(j.result)) return;
            var best = null;
            j.result.forEach(function (d) {
              if (d && typeof d.domain === "string" && /^[A-Za-z0-9._-]{1,63}$/.test(d.domain)) {
                if (!best || d.domain.length < best.length) best = d.domain;
              }
            });
            if (best) {
              lastWallet.sns = best.toLowerCase() + ".sol";
              document.getElementById("hcUser").textContent = lastWallet.sns;
            }
          })
          .catch(function () {});
      }

      /* ——— RPC access ———
         Fixed allowlist of public HTTPS endpoints, fixed JSON-RPC method
         names, a hard timeout on every call, and shape-checked results.
         Error details from servers are never shown to the visitor. */
      function rpcCall(method, params, timeoutMs) {
        var body = JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params });
        var limit = timeoutMs || 15000;
        function attempt() {
          var chain = Promise.reject(new Error("start"));
          RPC_ENDPOINTS.forEach(function (url) {
            chain = chain.catch(function () {
              var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
              var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, limit) : null;
              return fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: body,
                signal: ctrl ? ctrl.signal : undefined
              }).then(function (r) {
                if (timer) clearTimeout(timer);
                if (!r.ok) throw new Error("http");
                return r.json();
              }).then(function (j) {
                if (!j || j.error || typeof j.result === "undefined") throw new Error("rpc");
                return j.result;
              }).catch(function (e) {
                if (timer) clearTimeout(timer);
                throw e;
              });
            });
          });
          return chain;
        }
        /* Public endpoints rate-limit in bursts; delayed retries of
           the whole chain clear most transient refusals. */
        return attempt().catch(function () {
          return new Promise(function (res) { setTimeout(res, 1500); }).then(attempt);
        }).catch(function () {
          return new Promise(function (res) { setTimeout(res, 4000); }).then(attempt);
        });
      }

      function tokenUiAmount(ta) {
        if (!ta) return 0;
        if (typeof ta.uiAmount === "number") return ta.uiAmount;
        var raw = parseFloat(ta.amount || "0");
        var dec = typeof ta.decimals === "number" ? ta.decimals : 9;
        return isNaN(raw) ? 0 : raw / Math.pow(10, dec);
      }

      /* Holding history: signatures for the wallet's $rkuSOL token
         accounts, oldest first, then each transaction's post-balances.
         Score integrates balance over time (balance-days); it stops
         accruing while the balance is zero and resumes from the
         accumulated total when the wallet stakes again. Histories up
         to EXACT_HISTORY_TX transactions are reconstructed exactly;
         longer histories are estimated from weekly samples and
         flagged as approximate instead of being left blank. */
      var EXACT_HISTORY_TX = 2000;
      var SAMPLE_STEP_MS = 7 * 86400000;
      function fetchSignatures(acct) {
        var all = [];
        function page(before) {
          var opts = { limit: 1000 };
          if (before) opts.before = before;
          return rpcCall("getSignaturesForAddress", [acct, opts]).then(function (res) {
            var arr = Array.isArray(res) ? res : [];
            for (var i = 0; i < arr.length; i++) all.push(arr[i]);
            if (arr.length === 1000 && all.length < 20000) {
              return page(arr[arr.length - 1].signature);
            }
            return all;
          });
        }
        return page(null);
      }
      function txTotalBalance(tx, owner) {
        try {
          var post = (tx.meta && tx.meta.postTokenBalances) || [];
          var sum = 0, found = false;
          for (var i = 0; i < post.length; i++) {
            if (post[i].mint === RKU_MINT && post[i].owner === owner) {
              sum += tokenUiAmount(post[i].uiTokenAmount);
              found = true;
            }
          }
          return found ? sum : null;
        } catch (e) { return null; }
      }
      /* Batched getTransaction: one JSON-RPC array request per chunk
         of 20 signatures. Any endpoint that refuses arrays falls back
         to individual calls, so the result is the same either way. */
      function rpcBatchRaw(payload) {
        var body = JSON.stringify(payload);
        var chain = Promise.reject(new Error("start"));
        RPC_ENDPOINTS.forEach(function (url) {
          chain = chain.catch(function () {
            var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
            var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 30000) : null;
            return fetch(url, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: body,
              signal: ctrl ? ctrl.signal : undefined
            }).then(function (r) {
              if (timer) clearTimeout(timer);
              if (!r.ok) throw new Error("http");
              return r.json();
            }).then(function (j) {
              if (!Array.isArray(j)) throw new Error("shape");
              return j;
            }).catch(function (e) {
              if (timer) clearTimeout(timer);
              throw e;
            });
          });
        });
        return chain;
      }
      function rpcBatchTx(sigs) {
        var out = new Array(sigs.length);
        /* Any slot the batch left empty (per-item error, e.g. a 429)
           is refetched individually — a missing transaction must never
           be silently read as "balance unchanged". */
        function fillMissing(start, slice) {
          var missing = [];
          for (var k = 0; k < slice.length; k++) if (!out[start + k]) missing.push(k);
          if (!missing.length) return Promise.resolve();
          var i = 0;
          function step() {
            if (i >= missing.length) return Promise.resolve();
            var part = missing.slice(i, i + 5);
            i += part.length;
            return Promise.all(part.map(function (k) {
              return rpcCall("getTransaction", [slice[k], { encoding: "jsonParsed", maxSupportedTransactionVersion: 1 }])
                .then(function (tx) { out[start + k] = tx; })
                .catch(function () {});
            })).then(step);
          }
          return step();
        }
        function chunkAt(start) {
          if (start >= sigs.length) return Promise.resolve(out);
          var slice = sigs.slice(start, start + 20);
          var payload = slice.map(function (sg, j) {
            return { jsonrpc: "2.0", id: j, method: "getTransaction",
                     params: [sg, { encoding: "jsonParsed", maxSupportedTransactionVersion: 1 }] };
          });
          return rpcBatchRaw(payload).then(function (arr) {
            arr.forEach(function (item) {
              if (item && typeof item.id === "number" && item.result) out[start + item.id] = item.result;
            });
          }).catch(function () {
            /* Batch refused wholesale — fillMissing fetches singly. */
          }).then(function () {
            return fillMissing(start, slice);
          }).then(function () {
            return chunkAt(start + slice.length);
          });
        }
        return chunkAt(0);
      }
      function computeHistory(owner, acctPubkeys) {
        var jobs = acctPubkeys.map(function (pk) {
          return fetchSignatures(pk).catch(function () { return []; });
        });
        return Promise.all(jobs).then(function (lists) {
          var bySig = {};
          lists.forEach(function (list) {
            list.forEach(function (sg) {
              if (sg && sg.signature && typeof sg.blockTime === "number" && !sg.err) {
                bySig[sg.signature] = sg.blockTime;
              }
            });
          });
          var sigs = Object.keys(bySig).map(function (sg) {
            return { signature: sg, t: bySig[sg] * 1000 };
          }).sort(function (a, b) { return a.t - b.t; });
          if (!sigs.length) return { days: 0, score: 0, capped: false, approx: false };
          var now = Date.now();
          var days = Math.max(0, Math.floor((now - sigs[0].t) / 86400000));
          var approx = false;
          var use = sigs;
          if (sigs.length > EXACT_HISTORY_TX) {
            approx = true;
            use = [sigs[0]];
            var lastT = sigs[0].t;
            for (var i = 1; i < sigs.length - 1; i++) {
              if (sigs[i].t - lastT >= SAMPLE_STEP_MS) { use.push(sigs[i]); lastT = sigs[i].t; }
            }
            use.push(sigs[sigs.length - 1]);
          }
          return rpcBatchTx(use.map(function (s) { return s.signature; })).then(function (txs) {
            var score = 0, prev = 0, missingTx = 0;
            for (var i = 0; i < use.length; i++) {
              if (!txs[i]) missingTx++;
              var b = txs[i] ? txTotalBalance(txs[i], owner) : null;
              if (typeof b === "number") prev = b;
              var nextT = i + 1 < use.length ? use[i + 1].t : now;
              score += prev * Math.max(0, (nextT - use[i].t) / 86400000);
            }
            /* A transaction that could not be read even after retries
               makes the integral an estimate — say so in the UI. */
            if (missingTx) approx = true;
            return { days: days, score: score, capped: false, approx: approx };
          });
        });
      }

      /* Leaderboard rank by holder score (balance-days), the same
         basis as the Raiku Discord bot. Scores for every holder cannot
         be recomputed live in the browser, so they come from
         leaderboard.json — an offline snapshot of exact on-chain
         integrations, refreshed daily. Each entry is extrapolated to
         now with its snapshot balance; the checked wallet's own score
         is always the live one computed above. If the snapshot cannot
         be loaded, the rank falls back to current balance and the
         card says so explicitly. */
      var leaderboardPromise = null;
      function loadLeaderboard() {
        if (!leaderboardPromise) {
          leaderboardPromise = fetch("leaderboard.json", { cache: "no-cache" })
            .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
            .then(function (j) {
              if (!j || !Array.isArray(j.owners) || typeof j.asOf !== "number") throw new Error("shape");
              return j;
            })
            .catch(function () { leaderboardPromise = null; return null; });
        }
        return leaderboardPromise;
      }
      function computeRank(owner, myBal, myScore) {
        if (!(myBal > 0)) return Promise.resolve(null);
        return loadLeaderboard().then(function (lb) {
          if (lb && typeof myScore === "number") {
            var days = Math.max(0, (Date.now() - lb.asOf) / 86400000);
            var above = 0;
            for (var i = 0; i < lb.owners.length; i++) {
              var e = lb.owners[i];
              if (e[0] === owner) continue;
              if (e[1] + e[2] * days > myScore + 1e-9) above++;
            }
            return { rank: above + 1, total: lb.owners.length, byScore: true, asOf: lb.asOf };
          }
          return computeRankByBalance(owner, myBal);
        });
      }

      /* ——— Public holder leaderboard ———
         Same daily snapshot as the rank computation, with every score
         extrapolated to now (snapshot score + balance × days since).
         Shows the top 10; search scans every holder. Clicking a row
         runs the wallet checker for that address. */
      var lbView = null;
      function lbMetaText() {
        var d = dict();
        if (!lbView) return "";
        if (lbView.tiersLive) {
          var tpl = d.lbMetaLive || I18N.en.lbMetaLive;
          var t = new Date(lbView.tiersAt).toLocaleTimeString(LOCALES[curLang] || "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
          return tpl.replace("{n}", fmtInt(lbView.total)).replace("{t}", t);
        }
        var tpl2 = d.lbMeta || I18N.en.lbMeta;
        return tpl2.replace("{n}", fmtInt(lbView.total));
      }
      function lbRefresh() {
        var inp = document.getElementById("lbSearch");
        if (inp) inp.setAttribute("placeholder", dict().lbSearchPh || I18N.en.lbSearchPh);
        var meta = document.getElementById("lbMeta");
        if (meta && lbView) meta.textContent = lbMetaText();
        drawLbTiers();
      }
      var lbMode = "score";
      function lbOrdered() {
        if (lbMode === "balance") return lbView.rows.slice().sort(function (a, b) { return b.bal - a.bal; });
        return lbView.rows;
      }
      function lbApplySearch() {
        if (!lbView) return;
        var q = (document.getElementById("lbSearch").value || "").trim().toLowerCase();
        var src = lbOrdered();
        if (!q) { drawLbRows(src.slice(0, 10)); return; }
        var hits = src.filter(function (r) { return r.addr.toLowerCase().indexOf(q) !== -1; });
        drawLbRows(hits.slice(0, 10));
      }
      function setLbMode(m) {
        lbMode = m;
        var bs = document.getElementById("lbModeScore"), bb = document.getElementById("lbModeBal");
        if (bs) bs.classList.toggle("on", m === "score");
        if (bb) bb.classList.toggle("on", m === "balance");
        lbApplySearch();
      }
      function drawLbTiers() {
        var box = document.getElementById("lbTiers");
        if (!box || !lbView) return;
        while (box.firstChild) box.removeChild(box.firstChild);
        var unit = dict().lbTierUnit || I18N.en.lbTierUnit;
        [["Platinum", lbView.tiers.Platinum], ["Gold", lbView.tiers.Gold], ["Hodler", lbView.tiers.Hodler]].forEach(function (t) {
          var card = document.createElement("div");
          card.className = "lb-tierstat";
          var im = document.createElement("img");
          im.className = "ts-img";
          im.src = t[0] === "Platinum" ? "ryku-royal.webp" : (t[0] === "Gold" ? "ryku-gold.webp" : "ryku.webp");
          im.alt = "";
          card.appendChild(im);
          var nm = document.createElement("div"); nm.className = "ts-name"; setTkText(nm, "$rkuSOL " + t[0]);
          var num = document.createElement("div"); num.className = "ts-num"; num.textContent = fmtInt(t[1]);
          var un = document.createElement("div"); un.className = "ts-unit"; un.textContent = unit;
          card.appendChild(nm); card.appendChild(num); card.appendChild(un);
          box.appendChild(card);
        });
        var note = document.getElementById("lbTiersNote");
        if (note) {
          if (lbView.tiersLive) {
            var t = new Date(lbView.tiersAt).toLocaleTimeString(LOCALES[curLang] || "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
            note.textContent = (dict().lbLiveNote || I18N.en.lbLiveNote).replace("{t}", t);
          } else {
            var d = new Date(lbView.asOf).toLocaleDateString(LOCALES[curLang] || "en-US", { day: "numeric", month: "short", year: "numeric" });
            note.textContent = (dict().lbSnapNote || I18N.en.lbSnapNote).replace("{d}", d);
          }
        }
      }
      /* Tier statistics from CURRENT on-chain balances (one
         getProgramAccounts read, aggregated per owner). Wallets that
         unstaked to zero are naturally excluded. Falls back to the
         snapshot counts when the live read fails. */
      var lbTiersBusy = false;
      function loadLiveTiers() {
        if (lbTiersBusy || !lbView) return;
        lbTiersBusy = true;
        rpcCall("getProgramAccounts", [TOKEN_PROGRAM, {
          encoding: "jsonParsed",
          filters: [{ dataSize: 165 }, { memcmp: { offset: 0, bytes: RKU_MINT } }]
        }], 30000).then(function (res) {
          if (!Array.isArray(res)) throw new Error("shape");
          var perOwner = {};
          res.forEach(function (item) {
            try {
              var info = item.account.data.parsed.info;
              var o = info.owner;
              if (typeof o !== "string") return;
              perOwner[o] = (perOwner[o] || 0) + tokenUiAmount(info.tokenAmount);
            } catch (e) { /* skip unparsable account */ }
          });
          applyLiveBalances(perOwner);
        }).catch(function () { /* keep snapshot counts */ }).then(function () { lbTiersBusy = false; });
      }
      /* Rebuild the leaderboard rows from CURRENT on-chain balances:
         balances and both rankings become live, wallets that unstaked
         to zero drop out, new holders appear. Scores keep their baked
         history plus live accrual (balance × days since the snapshot). */
      function applyLiveBalances(perOwner) {
        var days = Math.max(0, (Date.now() - lbView.asOf) / 86400000);
        var byAddr = {};
        lbView.rows.forEach(function (r) { byAddr[r.addr] = r; });
        var rows = [];
        Object.keys(perOwner).forEach(function (addr) {
          var bal = perOwner[addr];
          if (!(bal > 0)) return;
          var r = byAddr[addr] || { addr: addr, baked: 0 };
          r.bal = bal;
          r.score = (r.baked || 0) + bal * days;
          rows.push(r);
        });
        if (!rows.length) return;
        rows.sort(function (a, b) { return b.score - a.score; });
        rows.forEach(function (r, i) { r.rank = i + 1; });
        rows.slice().sort(function (a, b) { return b.bal - a.bal; }).forEach(function (r, i) { r.rankBal = i + 1; });
        var tiers = { Platinum: 0, Gold: 0, Hodler: 0 };
        rows.forEach(function (r) { var t = tierFor(r.bal); if (t) tiers[t]++; });
        lbView.rows = rows;
        lbView.total = rows.length;
        lbView.tiers = tiers;
        lbView.tiersLive = true;
        lbView.tiersAt = Date.now();
        lbApplySearch();
        lbRefresh();
      }
      function drawLbRows(rows) {
        var box = document.getElementById("lbRows");
        if (!box) return;
        while (box.firstChild) box.removeChild(box.firstChild);
        if (!rows.length) {
          var empty = document.createElement("div");
          empty.className = "lb-empty";
          empty.textContent = dict().lbNone || I18N.en.lbNone;
          box.appendChild(empty);
          return;
        }
        rows.forEach(function (r) {
          var rank = lbMode === "balance" ? r.rankBal : r.rank;
          var row = document.createElement("button");
          row.type = "button";
          row.className = "lb-row" + (rank <= 3 ? " lb-top" : "");
          var cRank = document.createElement("span"); cRank.className = "lb-c-rank"; cRank.textContent = "#" + rank;
          var cHold = document.createElement("span"); cHold.className = "lb-c-holder mono";
          var addrTxt = document.createElement("span"); addrTxt.textContent = maskAddr(r.addr);
          cHold.appendChild(addrTxt);
          var tier = tierFor(r.bal);
          if (tier) { var tp = document.createElement("span"); tp.className = "lb-tier"; tp.textContent = tier; cHold.appendChild(tp); }
          var cBal = document.createElement("span"); cBal.className = "lb-c-bal"; cBal.textContent = nf({ maximumFractionDigits: r.bal < 1 ? 4 : 2 }).format(r.bal);
          var cScore = document.createElement("span"); cScore.className = "lb-c-score"; cScore.textContent = fmtInt(Math.round(r.score));
          row.appendChild(cRank); row.appendChild(cHold); row.appendChild(cBal); row.appendChild(cScore);
          row.addEventListener("click", function () { checkAddressFromUi(r.addr, ""); });
          box.appendChild(row);
        });
      }
      function renderLeaderboard() {
        loadLeaderboard().then(function (lb) {
          var box = document.getElementById("lbRows");
          if (!box) return;
          if (!lb) {
            var empty = document.createElement("div");
            empty.className = "lb-empty";
            empty.textContent = dict().lbNone || I18N.en.lbNone;
            box.appendChild(empty);
            return;
          }
          var days = Math.max(0, (Date.now() - lb.asOf) / 86400000);
          var rows = lb.owners.map(function (e) { return { addr: e[0], baked: e[1], score: e[1] + e[2] * days, bal: e[2] }; });
          rows.sort(function (a, b) { return b.score - a.score; });
          rows.forEach(function (r, i) { r.rank = i + 1; });
          var tiers = { Platinum: 0, Gold: 0, Hodler: 0 };
          rows.forEach(function (r) { var t = tierFor(r.bal); if (t) tiers[t]++; });
          rows.slice().sort(function (a, b) { return b.bal - a.bal; }).forEach(function (r, i) { r.rankBal = i + 1; });
          lbView = { rows: rows, asOf: lb.asOf, total: rows.length, tiers: tiers, tiersLive: false, tiersAt: null };
          drawLbRows(lbOrdered().slice(0, 10));
          lbRefresh();
          loadLiveTiers();
          setInterval(loadLiveTiers, 60000);
        });
      }
      var lbSearchEl = document.getElementById("lbSearch");
      if (lbSearchEl) lbSearchEl.addEventListener("input", lbApplySearch);
      var lbModeScoreEl = document.getElementById("lbModeScore");
      if (lbModeScoreEl) lbModeScoreEl.addEventListener("click", function () { setLbMode("score"); });
      var lbModeBalEl = document.getElementById("lbModeBal");
      if (lbModeBalEl) lbModeBalEl.addEventListener("click", function () { setLbMode("balance"); });
      /* Fill the checker from elsewhere on the page (leaderboard row,
         watchlist chip, shared link) and run it. */
      function checkAddressFromUi(addr, xUser) {
        if (!document.getElementById("wform")) {
          location.href = "index.html?wallet=" + encodeURIComponent(addr) + (xUser ? "&x=" + encodeURIComponent(xUser) : "");
          return;
        }
        document.getElementById("wAddr").value = addr;
        document.getElementById("wX").value = xUser || "";
        var h = document.getElementById("walletH");
        if (h) h.scrollIntoView({ behavior: "smooth", block: "start" });
        document.getElementById("wform").requestSubmit();
      }
      if (document.getElementById("lbRows")) renderLeaderboard();

      /* ——— Dashboard ———
         One-screen live overview. Headline numbers reuse the same
         SNAP state as every other page (filled by fetchLive);
         holder tiers + top holders come from the leaderboard
         snapshot, then refresh from current on-chain balances
         exactly like the leaderboard's live tiers. */
      function renderDashboard() {
        if (!document.getElementById("dashStats")) return;
        var rate = SNAP.stakedSOL / SNAP.supply;
        var price = rkuPriceUSD(rate);
        var tvlLive = (SNAP.solUSD && SNAP.stakedSOL) ? SNAP.stakedSOL * SNAP.solUSD : SNAP.tvlUSD;
        var f2 = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
        setTxt("dashTvl", fmtUSD(tvlLive));
        setTxt("dashStaked", fmtInt(Math.round(SNAP.stakedSOL)));
        setTxt("dashHolders", fmtInt(SNAP.holders));
        setTxt("dashSupply", fmtInt(SNAP.supply));
        setTxt("dashSol", SNAP.solUSD ? "$" + nf(f2).format(SNAP.solUSD) : "—");
        setTxt("dashPrice", "$" + nf(f2).format(price));
        setTxt("dashApy", nf(f2).format(SNAP.apy) + "%");
        setTxt("dashScore", SNAP.totalScore ? fmtInt(Math.round(scoreNow())) : "—");
        var v = SNAP.validator;
        setTxt("dashEpoch", v && typeof v.epoch === "number" ? fmtInt(v.epoch) : "—");
        setTxt("dashLeader", v && typeof v.leaderSlots === "number" ? fmtInt(v.leaderSlots) : "—");
        setTxt("dashValStake", v && typeof v.stakeSOL === "number" ? fmtInt(Math.round(v.stakeSOL)) : "—");
        renderDashChart();
      }
      function renderDashChart() {
        var box = document.getElementById("dashChart");
        if (!box) return;
        var data = TVL.slice(TVL.length - 31);
        if (data.length < 2) return;
        var W = 360, H = 118, padL = 4, padR = 4, padT = 16, padB = 16;
        var iw = W - padL - padR, ih = H - padT - padB;
        var min = Math.min.apply(null, data.map(function (d) { return d[1]; }));
        var max = Math.max.apply(null, data.map(function (d) { return d[1]; }));
        var span = (max - min) * 1.12 || 1;
        min = min - (max - min) * 0.06;
        function X(i) { return padL + (i / (data.length - 1)) * iw; }
        function Y(v) { return padT + (1 - (v - min) / span) * ih; }
        var line = "";
        data.forEach(function (d, i) {
          line += (i === 0 ? "M" : "L") + X(i).toFixed(1) + "," + Y(d[1]).toFixed(1) + " ";
        });
        var area = line + "L" + X(data.length - 1).toFixed(1) + "," + (padT + ih) + " L" + X(0).toFixed(1) + "," + (padT + ih) + " Z";
        var lastV = data[data.length - 1][1];
        box.innerHTML =
          '<svg viewBox="0 0 ' + W + " " + H + '" role="presentation" aria-hidden="true">' +
          '<path d="' + area + '" fill="var(--chart-fill)"/>' +
          '<path d="' + line + '" fill="none" stroke="var(--chart)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="' + X(data.length - 1).toFixed(1) + '" cy="' + Y(lastV).toFixed(1) + '" r="3" fill="var(--chart)"/>' +
          '<text class="chart-axis" x="' + padL + '" y="11">' + fmtUSDM(max) + "</text>" +
          '<text class="chart-axis" x="' + (W - padR) + '" y="11" text-anchor="end">' + fmtUSDM(lastV) + "</text>" +
          '<text class="chart-axis" x="' + padL + '" y="' + (H - 3) + '">' + fmtDate(data[0][0]) + "</text>" +
          '<text class="chart-axis" x="' + (W - padR) + '" y="' + (H - 3) + '" text-anchor="end">' + fmtDate(data[data.length - 1][0]) + "</text>" +
          "</svg>";
        setTxt("dashChg30", fmtPct((lastV / data[0][1] - 1) * 100));
      }
      var dashLbView = null;
      function dashApplyBalances(perOwner, live) {
        var rows = [];
        Object.keys(perOwner).forEach(function (addr) {
          if (perOwner[addr] > 0) rows.push({ addr: addr, bal: perOwner[addr] });
        });
        if (!rows.length) return;
        rows.sort(function (a, b) { return b.bal - a.bal; });
        var tiers = { Platinum: 0, Gold: 0, Hodler: 0 };
        rows.forEach(function (r) { var t = tierFor(r.bal); if (t) tiers[t]++; });
        dashLbView = { rows: rows, tiers: tiers, total: rows.length, live: live, at: Date.now() };
        drawDashTiers();
        drawDashTop();
      }
      function drawDashTiers() {
        var bar = document.getElementById("dashTierBar");
        var legend = document.getElementById("dashTierLegend");
        if (!bar || !legend || !dashLbView) return;
        var total = dashLbView.total || 1;
        var defs = [
          ["Platinum", dashLbView.tiers.Platinum, "seg-plat", "plat"],
          ["Gold", dashLbView.tiers.Gold, "seg-gold", "gold"],
          ["Hodler", dashLbView.tiers.Hodler, "seg-hodl", "hodl"]
        ];
        bar.textContent = "";
        legend.textContent = "";
        var unit = dict().lbTierUnit || I18N.en.lbTierUnit;
        defs.forEach(function (t) {
          var pct = (t[1] / total) * 100;
          var seg = document.createElement("div");
          seg.className = "seg " + t[2];
          seg.style.width = pct.toFixed(2) + "%";
          bar.appendChild(seg);
          var item = document.createElement("span");
          item.className = "tl-item";
          var dot = document.createElement("span"); dot.className = "tl-dot " + t[3];
          var nm = document.createElement("span"); setTkText(nm, "$rkuSOL " + t[0]);
          var num = document.createElement("span"); num.className = "tl-num"; num.textContent = fmtInt(t[1]);
          var un = document.createElement("span"); un.className = "tl-pct";
          un.textContent = unit + " · " + nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(pct) + "%";
          item.appendChild(dot); item.appendChild(nm); item.appendChild(num); item.appendChild(un);
          legend.appendChild(item);
        });
        var note = document.getElementById("dashTierNote");
        if (note) {
          if (dashLbView.live) {
            var tm = new Date(dashLbView.at).toLocaleTimeString(LOCALES[curLang] || "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
            note.textContent = (dict().lbLiveNote || I18N.en.lbLiveNote).replace("{t}", tm);
          } else {
            note.textContent = dict().lbSnapNote || I18N.en.lbSnapNote;
          }
        }
      }
      function drawDashTop() {
        var box = document.getElementById("dashTop");
        if (!box || !dashLbView) return;
        box.textContent = "";
        dashLbView.rows.slice(0, 5).forEach(function (r, i) {
          var row = document.createElement("button");
          row.type = "button";
          row.className = "dash-top-row" + (i < 3 ? " top3" : "");
          var cRank = document.createElement("span"); cRank.className = "r"; cRank.textContent = "#" + (i + 1);
          var cHold = document.createElement("span"); cHold.className = "a mono";
          var addrTxt = document.createElement("span"); addrTxt.textContent = maskAddr(r.addr);
          cHold.appendChild(addrTxt);
          var tier = tierFor(r.bal);
          if (tier) { var tp = document.createElement("span"); tp.className = "lb-tier"; tp.textContent = tier; cHold.appendChild(tp); }
          var cBal = document.createElement("span"); cBal.className = "b";
          cBal.textContent = nf({ maximumFractionDigits: r.bal < 1 ? 4 : 2 }).format(r.bal);
          row.appendChild(cRank); row.appendChild(cHold); row.appendChild(cBal);
          row.addEventListener("click", function () { checkAddressFromUi(r.addr, ""); });
          box.appendChild(row);
        });
      }
      var dashLiveBusy = false;
      function dashLiveBalances() {
        if (dashLiveBusy || !document.getElementById("dashTierBar")) return;
        dashLiveBusy = true;
        rpcCall("getProgramAccounts", [TOKEN_PROGRAM, {
          encoding: "jsonParsed",
          filters: [{ dataSize: 165 }, { memcmp: { offset: 0, bytes: RKU_MINT } }]
        }], 30000).then(function (res) {
          if (!Array.isArray(res)) throw new Error("shape");
          var perOwner = {};
          res.forEach(function (item) {
            try {
              var info = item.account.data.parsed.info;
              var o = info.owner;
              if (typeof o !== "string") return;
              perOwner[o] = (perOwner[o] || 0) + tokenUiAmount(info.tokenAmount);
            } catch (e) { /* skip unparsable account */ }
          });
          dashApplyBalances(perOwner, true);
        }).catch(function () { /* keep snapshot counts */ }).then(function () { dashLiveBusy = false; });
      }
      function loadDashHolders() {
        if (!document.getElementById("dashTierBar")) return;
        loadLeaderboard().then(function (lb) {
          if (!lb) return;
          var per = {};
          lb.owners.forEach(function (e) { if (e[2] > 0) per[e[0]] = e[2]; });
          dashApplyBalances(per, false);
          dashLiveBalances();
        });
      }
      function fetchDashStakes() {
        var body = document.getElementById("dashStakesBody");
        if (!body) return;
        var d = dict();
        var status = document.getElementById("dashStakesStatus");
        if (!body.children.length && status) status.textContent = d.stakesLoading || I18N.en.stakesLoading;
        fetch("/.netlify/functions/stakes")
          .then(function (r) { return r.json(); })
          .then(function (j) {
            var rows = (j && Array.isArray(j.stakes)) ? j.stakes.slice(0, 5) : [];
            body.textContent = "";
            if (!rows.length) { if (status) status.textContent = d.stakesEmpty || I18N.en.stakesEmpty; return; }
            if (status) status.textContent = "";
            rows.forEach(function (st) {
              var tr = document.createElement("tr");
              var typeTd = document.createElement("td");
              var badge = document.createElement("span");
              badge.className = "feed-badge" + (st.type === "STAKE" ? " stake" : "");
              badge.textContent = st.type;
              typeTd.appendChild(badge);
              tr.appendChild(typeTd);
              tr.appendChild(td(nf({ minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(st.amount) + " $rkuSOL", "mono"));
              tr.appendChild(td(st.wallet ? maskAddr(st.wallet) : "—", "mono"));
              tr.appendChild(td(timeAgo(st.blockTime)));
              var txTd = document.createElement("td");
              var a = document.createElement("a");
              a.href = "https://solscan.io/tx/" + st.sig;
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              a.textContent = "Solscan ↗";
              txTd.appendChild(a);
              tr.appendChild(txTd);
              body.appendChild(tr);
            });
          })
          .catch(function () { if (status) status.textContent = d.stakesEmpty || I18N.en.stakesEmpty; });
      }

      /* Fallback rank by balance: one getProgramAccounts read of
         every $rkuSOL token account, aggregated per owner. Falls back
         further to the 20 largest accounts when the full read is
         refused; outside the top 20 the rank is shown as unknown. */
      var TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
      function computeRankByBalance(owner, myBal) {
        if (!(myBal > 0)) return Promise.resolve(null);
        return rpcCall("getProgramAccounts", [TOKEN_PROGRAM, {
          encoding: "jsonParsed",
          filters: [{ dataSize: 165 }, { memcmp: { offset: 0, bytes: RKU_MINT } }]
        }], 30000).then(function (res) {
          if (!Array.isArray(res)) throw new Error("shape");
          var perOwner = {};
          res.forEach(function (item) {
            try {
              var info = item.account.data.parsed.info;
              var o = info.owner;
              if (typeof o !== "string") return;
              perOwner[o] = (perOwner[o] || 0) + tokenUiAmount(info.tokenAmount);
            } catch (e) { /* skip unparsable account */ }
          });
          var owners = Object.keys(perOwner);
          if (!owners.length) throw new Error("empty");
          var above = 0;
          owners.forEach(function (o) { if (perOwner[o] > myBal + 1e-9) above++; });
          return { rank: above + 1, total: owners.length, byScore: false, asOf: null };
        }).catch(function () {
          return rpcCall("getTokenLargestAccounts", [RKU_MINT]).then(function (res) {
            var vals = (res && res.value) || [];
            var above = 0;
            vals.forEach(function (v) { if ((v.uiAmount || 0) > myBal + 1e-9) above++; });
            if (above < vals.length) return { rank: above + 1, total: null, byScore: false, asOf: null };
            return null;
          }).catch(function () { return null; });
        });
      }

      function tierFor(bal) {
        if (bal >= 100) return "Platinum";
        if (bal >= 10) return "Gold";
        if (bal > 0) return "Hodler";
        return null;
      }

      function hashStr(str) {
        var h = 2166136261;
        for (var i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = (h * 16777619) >>> 0;
        }
        return h;
      }
      /* Ryku holder portrait: the mascot pose follows the holder
         tier, and the address hash flips it for half of wallets so
         two holders of the same tier do not always look identical. */
      var RYKU_POSES = {
        Platinum: "ryku-royal.webp",
        Gold: "ryku-gold.webp"
      };
      var RYKU_HODLER_POSES = ["ryku.webp", "ryku-bronze.webp", "ryku-silver.webp"];
      function buildAvatar(addr, tier) {
        var box = document.getElementById("hcAvatar");
        while (box.firstChild) box.removeChild(box.firstChild);
        if (lastWallet && lastWallet.x && lastWallet.x.avatar) {
          var ximg = document.createElement("img");
          ximg.crossOrigin = "anonymous";
          ximg.src = lastWallet.x.avatar;
          ximg.alt = "";
          ximg.width = 512; ximg.height = 512;
          box.style.background = "";
          box.appendChild(ximg);
          return;
        }
        var h = hashStr(addr);
        var src = tier ? (RYKU_POSES[tier] || RYKU_HODLER_POSES[h % RYKU_HODLER_POSES.length]) : "ryku-sad.webp";
        var img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.width = 512; img.height = 512;
        if (h % 2 === 0) img.style.transform = "scaleX(-1)";
        box.style.background = src === "ryku.webp" ? "#9DBE6E" : (src === "ryku-sad.webp" ? "#A9B8A0" : "");
        box.appendChild(img);
      }

      function renderCard() {
        if (!lastWallet) return;
        var c = cdict();
        var lw = lastWallet;
        document.getElementById("hcRank").textContent = lw.rank ? "#" + fmtInt(lw.rank) : "—";
        document.getElementById("hcUser").textContent = lw.x ? lw.x.name : (lw.sns || shortAddr(lw.addr));
        var hcX = document.getElementById("hcX");
        if (hcX) { hcX.textContent = lw.x ? "@" + lw.x.username : ""; hcX.hidden = !lw.x; }
        var tier = tierFor(lw.rku);
        document.getElementById("hcTier").textContent = tier ? "$rkuSOL " + tier : c.none;
        document.getElementById("hcAddr").textContent = maskAddr(lw.addr);
        document.getElementById("hcBal").textContent = nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(lw.rku);
        document.getElementById("hcDays").textContent = fmtInt(lw.days || 0);
        document.getElementById("hcScore").textContent = typeof lw.score === "number" ? fmtInt(Math.round(lw.score)) : "—";
        var projEl = document.getElementById("hcProj");
        if (projEl) {
          if (typeof lw.score === "number" && lw.rku > 0) {
            var tpl = c.proj || CARD_I18N.en.proj;
            projEl.textContent = tpl.replace("{a}", fmtInt(Math.round(lw.score + lw.rku * 30))).replace("{b}", fmtInt(Math.round(lw.score + lw.rku * 90)));
            projEl.hidden = false;
          } else {
            projEl.hidden = true;
          }
        }
        var watchBtn = document.getElementById("hcWatch");
        if (watchBtn) watchBtn.textContent = wlIsSaved(lw.addr) ? (c.watchSaved || CARD_I18N.en.watchSaved) : (c.watchSave || CARD_I18N.en.watchSave);
        var bl = blacklinePower(lw.rku);
        document.getElementById("hcBlack").textContent = bl !== null ? "+" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(bl) : "—";
        buildAvatar(lw.addr, tier);
        var ex = document.getElementById("hcSolscan");
        ex.href = "https://solscan.io/account/" + lw.addr;
        ex.textContent = c.solscan;
        var sh = document.getElementById("hcShare");
        if (sh) {
          var shareTxt = "Holding " + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(lw.rku) + " $rkuSOL" +
            (lw.x ? " (@" + lw.x.username + ")" : "") +
            (tier ? " (" + tier + ")" : "") +
            (lw.rank ? " · rank #" + lw.rank : "") +
            (typeof lw.score === "number" ? " · score " + fmtInt(Math.round(lw.score)) : "") +
            (bl !== null ? " · +" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(bl) + " Blackline slots/yr" : "") +
            ". Checked live on rkusolhodler.vercel.app @raikucom";
          sh.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareTxt);
          sh.textContent = c.share || CARD_I18N.en.share;
        }
        var meta = document.getElementById("hcMeta");
        var rankNote = lw.rankByScore
          ? c.rankNote + (lw.rankAsOf ? " " + fmtLocalTime(lw.rankAsOf) : "")
          : (c.rankBalNote || CARD_I18N.en.rankBalNote || c.rankNote);
        var parts = [rankNote, c.comm];
        if (bl !== null) parts.push(c.blackNote || CARD_I18N.en.blackNote);
        if (lw.approx) parts.unshift(c.partial);
        meta.textContent = parts.join(" ");
        meta.hidden = false;
        document.getElementById("hCard").hidden = false;
        var ms = document.getElementById("mascotStage");
        if (ms) {
          ms.hidden = false;
          var sad = !(lw.rku > 0);
          var mImg = ms.querySelector(".ryku-wrap img");
          if (mImg) mImg.src = sad ? "ryku-sad.webp" : "ryku.webp";
          ms.classList.toggle("sad", sad);
          var cta = document.getElementById("sadCta");
          if (cta) { cta.textContent = c.sadCta || ""; cta.hidden = !sad; }
          ms.classList.remove("celebrate");
          if (!sad) {
            void ms.offsetWidth;
            ms.classList.add("celebrate");
            setTimeout(function () { ms.classList.remove("celebrate"); }, 3000);
          }
        }
      }

      function renderWalletResult() {
        if (!lastWallet) return;
        var w = wdict();
        var rate = SNAP.stakedSOL / SNAP.supply;
        var price = rkuPriceUSD(rate);
        var stakeSOL = lastWallet.rku * rate;
        document.getElementById("wRku").textContent = nf({ maximumFractionDigits: 4 }).format(lastWallet.rku);
        document.getElementById("wSol").textContent = typeof lastWallet.sol === "number" ? nf({ maximumFractionDigits: 4 }).format(lastWallet.sol) : "—";
        document.getElementById("wStake").textContent = nf({ maximumFractionDigits: 4 }).format(stakeSOL) + " SOL";
        document.getElementById("wUsd").textContent = "$" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(lastWallet.rku * price);
        var share = SNAP.supply > 0 ? lastWallet.rku / SNAP.supply * 100 : 0;
        document.getElementById("wShare").textContent = nf({ minimumFractionDigits: share > 0 && share < 0.01 ? 4 : 2, maximumFractionDigits: share > 0 && share < 0.01 ? 4 : 2 }).format(share) + "%";
        document.getElementById("wSpl").textContent = typeof lastWallet.splCount === "number" ? fmtInt(lastWallet.splCount) : "—";
        document.getElementById("wLast").textContent = lastWallet.lastActive ? timeAgo(lastWallet.lastActive) : "—";
        document.getElementById("wYield").textContent = nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(stakeSOL * (SNAP.apy / 100)) + " SOL";
        document.getElementById("wBorrow").textContent = "$" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(lastWallet.rku * price * 0.75);
        document.getElementById("wResults").hidden = false;
        document.getElementById("wMeta").hidden = false;
        document.getElementById("wChecked").textContent = w.checkedAt + " · " + lastWallet.when.toLocaleString(LOCALES[curLang] || "en-US");
        var ex = document.getElementById("wExplorer");
        ex.href = "https://solscan.io/account/" + lastWallet.addr;
        ex.textContent = w.viewExplorer;
      }

      /* Optional X identity for the holder card: public profile lookup by
         username only (via our own /xprofile endpoint). Cosmetic — it does
         not prove the wallet belongs to that X account. Failures are silent
         and the card simply keeps the Ryku avatar. */
      function fetchXProfile(username) {
        fetch("/.netlify/functions/xprofile?u=" + encodeURIComponent(username))
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) {
            if (j && j.ok && lastWallet) {
              lastWallet.x = { username: j.username, name: j.name, avatar: j.avatar };
              renderCard();
            }
          })
          .catch(function () {});
      }

      /* Secondary wallet facts (SPL token count + last activity), fetched
         after the main result so they never block it. */
      function fetchWalletExtras(addr) {
        rpcCall("getTokenAccountsByOwner", [addr, { programId: TOKEN_PROGRAM }, { encoding: "jsonParsed" }])
          .catch(function () { return null; })
          .then(function (splRes) {
            if (lastWallet && lastWallet.addr === addr && splRes && Array.isArray(splRes.value)) {
              var n = 0;
              splRes.value.forEach(function (acc) {
                try { if (tokenUiAmount(acc.account.data.parsed.info.tokenAmount) > 0) n++; } catch (e) {}
              });
              lastWallet.splCount = n;
              renderWalletResult();
            }
            return rpcCall("getSignaturesForAddress", [addr, { limit: 1 }]).catch(function () { return null; });
          })
          .then(function (sigRes) {
            if (lastWallet && lastWallet.addr === addr && Array.isArray(sigRes) && sigRes[0] && sigRes[0].blockTime) {
              lastWallet.lastActive = sigRes[0].blockTime;
              renderWalletResult();
            }
          })
          .catch(function () {});
      }

      /* Card download: the PNG is drawn on a local canvas from the
         values already on screen — no image service is involved and
         the filename is built from the shortened address only. */
      var hcDownloadEl = document.getElementById("hcDownload");
      if (hcDownloadEl) hcDownloadEl.addEventListener("click", function () {
        if (!lastWallet) return;
        var lw = lastWallet;
        var c = cdict();
        var cv = document.createElement("canvas");
        cv.width = 1240; cv.height = 800;
        var g = cv.getContext("2d");
        if (!g) return;
        g.fillStyle = "#EFEEE9"; g.fillRect(0, 0, 1240, 800);
        function rr(x, y, w, h, r) {
          g.beginPath();
          g.moveTo(x + r, y);
          g.arcTo(x + w, y, x + w, y + h, r);
          g.arcTo(x + w, y + h, x, y + h, r);
          g.arcTo(x, y + h, x, y, r);
          g.arcTo(x, y, x + w, y, r);
          g.closePath();
        }
        rr(14, 14, 1212, 772, 8); g.strokeStyle = "#223D0E"; g.lineWidth = 3; g.stroke();
        rr(56, 54, 84, 84, 6); g.fillStyle = "#223D0E"; g.fill();
        g.save(); g.translate(56, 54); g.scale(0.84, 0.84); g.fillStyle = "#EFEEE9";
        g.fill(new Path2D("M81.3 25.6L82.6 25.4L84.3 26.4L90.9 38.1L85.4 48.4L83.0 51.1L70.3 50.9L70.0 49.1L75.8 39.6L75.7 38.6L19.6 38.6L18.7 37.4L25.4 25.8Z"));
        g.fill(new Path2D("M27.1 43.6L58.1 43.4L68.3 61.0L95.1 61.0L96.0 62.3L88.9 74.2L61.7 74.6L58.2 70.0L50.7 56.6L21.0 56.6L20.1 54.9Z"));
        g.fill(new Path2D("M11.0 61.2L36.8 61.0L38.8 63.4L40.7 68.1L36.4 74.6L4.9 74.2L4.0 73.3L4.4 71.4L9.9 61.9Z"));
        g.restore();
        g.textAlign = "left"; g.fillStyle = "#223D0E"; g.font = "700 40px system-ui, sans-serif";
        g.fillText("Raiku", 166, 92);
        g.fillStyle = "rgba(34,61,14,0.55)"; g.font = "600 22px system-ui, sans-serif";
        g.fillText(tkUpper(c.sub), 166, 128);
        g.textAlign = "right"; g.fillStyle = "#223D0E"; g.font = "800 56px system-ui, monospace";
        g.fillText(lw.rank ? "#" + lw.rank : "—", 1170, 100);
        g.fillStyle = "rgba(34,61,14,0.55)"; g.font = "400 20px system-ui, sans-serif";
        g.fillText(c.rank, 1170, 134);
        g.strokeStyle = "rgba(34,61,14,0.18)"; g.lineWidth = 1;
        g.beginPath(); g.moveTo(56, 168); g.lineTo(1184, 168); g.stroke();
        g.textAlign = "left";
        var avImg = document.querySelector("#hcAvatar img");
        g.save();
        g.beginPath(); g.rect(66, 206, 124, 124); g.clip();
        g.fillStyle = "#9DBE6E"; g.fillRect(66, 206, 124, 124);
        if (avImg && avImg.complete && avImg.naturalWidth > 0) {
          var iw = avImg.naturalWidth, ih = avImg.naturalHeight;
          var sc = Math.max(124 / iw, 124 / ih);
          var dw = iw * sc, dh = ih * sc;
          var dx = 66 + (124 - dw) / 2, dy = 206 + (124 - dh) / 2;
          if (!lw.x && hashStr(lw.addr) % 2 === 0) {
            g.translate(66 + 124, 0); g.scale(-1, 1);
            dx = 124 - (dx - 66) - dw;
          }
          g.drawImage(avImg, dx, dy, dw, dh);
        } else {
          var h = hashStr(lw.addr);
          var cols = ["#E8A33D", "#B4552D", "#5B7C3A", "#F2CC8F", "#31456B"];
          var cell = 124 / 5;
          for (var y = 0; y < 5; y++) {
            for (var x = 0; x < 3; x++) {
              h = (h * 1103515245 + 12345) >>> 0;
              if ((h >> 16) % 2 === 0) continue;
              g.fillStyle = cols[(h >> 8) % cols.length];
              g.fillRect(66 + x * cell, 206 + y * cell, cell, cell);
              g.fillRect(66 + (4 - x) * cell, 206 + y * cell, cell, cell);
            }
          }
        }
        g.restore();
        g.strokeStyle = "rgba(34,61,14,0.35)"; g.lineWidth = 1;
        g.strokeRect(66, 206, 124, 124);
        g.fillStyle = "#223D0E";
        var userTxt = lw.x ? lw.x.name : (lw.sns || shortAddr(lw.addr));
        var ufs = 46;
        g.font = "700 " + ufs + "px system-ui, sans-serif";
        while (g.measureText(userTxt).width > 560 && ufs > 20) { ufs -= 2; g.font = "700 " + ufs + "px system-ui, sans-serif"; }
        g.fillText(userTxt, 226, 262);
        var pillY = 280;
        if (lw.x) {
          g.fillStyle = "rgba(34,61,14,0.6)";
          g.font = "600 22px system-ui, sans-serif";
          g.fillText("@" + lw.x.username, 226, 292);
          pillY = 304;
        }
        var tier = tierFor(lw.rku);
        var tierTxt = tier ? "$rkuSOL " + tier : c.none;
        g.font = "600 24px system-ui, sans-serif";
        var tw = g.measureText(tierTxt).width;
        rr(226, pillY, tw + 36, 42, 21); g.fillStyle = "#223D0E"; g.fill();
        g.fillStyle = "#EFEEE9";
        g.fillText(tierTxt, 244, pillY + 30);
        rr(806, 196, 364, 150, 6); g.strokeStyle = "rgba(34,61,14,0.35)"; g.lineWidth = 1.5; g.stroke();
        g.fillStyle = "rgba(34,61,14,0.55)"; g.font = "400 19px system-ui, sans-serif";
        g.fillText(c.bal, 832, 234);
        g.fillStyle = "#223D0E"; g.font = "800 50px system-ui, monospace";
        g.fillText(nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(lw.rku), 832, 292);
        g.fillStyle = "rgba(34,61,14,0.7)"; g.font = "400 21px system-ui, sans-serif";
        g.fillText("$rkuSOL", 832, 326);
        g.strokeStyle = "rgba(34,61,14,0.18)"; g.lineWidth = 1;
        g.beginPath(); g.moveTo(56, 400); g.lineTo(1184, 400); g.stroke();
        g.beginPath(); g.moveTo(430, 400); g.lineTo(430, 530); g.stroke();
        g.beginPath(); g.moveTo(812, 400); g.lineTo(812, 530); g.stroke();
        g.fillStyle = "rgba(34,61,14,0.55)"; g.font = "400 19px system-ui, sans-serif";
        g.fillText(c.days, 56, 444);
        g.fillText(c.score, 454, 444);
        g.fillText(c.black || "BLACKLINE POWER", 836, 444);
        g.fillStyle = "#223D0E"; g.font = "800 46px system-ui, monospace";
        g.fillText(fmtInt(lw.days || 0), 56, 502);
        g.fillText(typeof lw.score === "number" ? fmtInt(Math.round(lw.score)) : "—", 454, 502);
        var blv = blacklinePower(lw.rku);
        g.fillText(blv !== null ? "+" + nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(blv) : "—", 836, 502);
        g.fillStyle = "rgba(34,61,14,0.7)"; g.font = "400 21px system-ui, sans-serif";
        g.fillText("Slots/yr", 836, 540);
        g.fillStyle = "rgba(34,61,14,0.55)"; g.font = "400 20px system-ui, sans-serif";
        var note = c.note;
        if (note.length > 92) note = note.slice(0, 92) + "…";
        g.fillText(note, 56, 590);
        var addrY = 640, siteY = 690;
        if (typeof lw.score === "number" && lw.rku > 0) {
          var ptpl = c.proj || CARD_I18N.en.proj;
          var ptxt = ptpl.replace("{a}", fmtInt(Math.round(lw.score + lw.rku * 30))).replace("{b}", fmtInt(Math.round(lw.score + lw.rku * 90)));
          g.fillStyle = "#3E6416"; g.font = "600 20px system-ui, sans-serif";
          g.fillText(ptxt, 56, 622);
          addrY = 660; siteY = 706;
        }
        g.fillStyle = "rgba(34,61,14,0.55)"; g.font = "400 18px ui-monospace, monospace";
        g.fillText(maskAddr(lw.addr), 56, addrY);
        g.fillText("rkusolhodler.netlify.app", 56, siteY);
        var a = document.createElement("a");
        a.download = "rkusol-holder-" + lw.addr.slice(0, 4) + lw.addr.slice(-4) + ".png";
        a.href = cv.toDataURL("image/png");
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      });

      /* Anonymous usage counter: page visits + wallet checks. For a check
         only the SHA-256 hash of the address is sent (to count unique
         addresses); the raw address never goes to the counter. */
      function trackSend(payload) {
        try {
          fetch("/.netlify/functions/track", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            keepalive: true,
          }).catch(function () {});
        } catch (e) { /* counting must never break the page */ }
      }
      function trackCheck(addr) {
        try {
          if (window.crypto && crypto.subtle && crypto.subtle.digest) {
            crypto.subtle.digest("SHA-256", new TextEncoder().encode(addr)).then(function (buf) {
              var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
                return ("0" + b.toString(16)).slice(-2);
              }).join("");
              trackSend({ t: "check", h: hex });
            }).catch(function () { trackSend({ t: "check" }); });
          } else {
            trackSend({ t: "check" });
          }
        } catch (e) { /* ignore */ }
      }
      trackSend({ t: "visit" });

      function runWalletCheck(addr, snsName) {
        var w = wdict();
        var c = cdict();
        var status = document.getElementById("wStatus");
        trackCheck(addr);
        inFlight = true;
        var btn = document.getElementById("wBtn");
        btn.disabled = true;
        status.textContent = w.checking;
        status.className = "wstatus";
        var acctPubkeys = [];
        rpcCall("getTokenAccountsByOwner", [addr, { mint: RKU_MINT }, { encoding: "jsonParsed" }])
          .then(function (res) {
            var total = 0;
            var accts = (res && res.value) || [];
            for (var i = 0; i < accts.length; i++) {
              try {
                if (typeof accts[i].pubkey === "string") acctPubkeys.push(accts[i].pubkey);
                total += tokenUiAmount(accts[i].account.data.parsed.info.tokenAmount);
              } catch (e) { /* skip unparsable account */ }
            }
            return total;
          })
          .then(function (rku) {
            /* Sequential on purpose: parallel calls burst against
               rate-limited public endpoints. The SOL balance is
               secondary and never blocks the token result. */
            return rpcCall("getBalance", [addr]).catch(function () { return null; }).then(function (balRes) {
              var sol = balRes && typeof balRes.value === "number" ? balRes.value / 1e9 : null;
              status.textContent = c.hist;
              var pHist = rku > 0 || acctPubkeys.length
                ? computeHistory(addr, acctPubkeys).catch(function () { return { days: 0, score: null, capped: true, approx: false }; })
                : Promise.resolve({ days: 0, score: 0, capped: false, approx: false });
              return pHist.then(function (hist) {
                status.textContent = c.rankp;
                return computeRank(addr, rku, hist.score).then(function (rk) {
                  lastWallet = {
                    addr: addr, rku: rku, sol: sol, when: new Date(), sns: snsName || null,
                    days: hist.days, score: hist.score, capped: hist.capped, approx: hist.approx,
                    rank: rk ? rk.rank : null, rankTotal: rk ? rk.total : null,
                    rankByScore: rk ? !!rk.byScore : false, rankAsOf: rk ? rk.asOf : null
                  };
                  renderWalletResult();
                  renderCard();
                  fetchWalletExtras(addr);
                  if (!snsName) fetchSnsName(addr);
                  if (pendingXUser) fetchXProfile(pendingXUser);
                  status.textContent = hist.capped ? w.lookupFail : (hist.approx ? c.partial : "");
                  status.className = hist.capped ? "wstatus err" : "wstatus";
                });
              });
            });
          })
          .catch(function () {
          status.textContent = w.lookupFail;
          status.className = "wstatus err";
        }).then(function () {
          inFlight = false;
          btn.disabled = false;
        });
      }

      var wformEl = document.getElementById("wform");
      if (wformEl) wformEl.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (inFlight) return;
        var w = wdict();
        var status = document.getElementById("wStatus");
        var raw = document.getElementById("wAddr").value.trim();
        pendingXUser = document.getElementById("wX").value.trim().replace(/^@/, "");
        var solMatch = /^(.+)\.sol$/i.exec(raw);
        if (solMatch) {
          var name = solMatch[1].trim().toLowerCase();
          if (!/^[a-z0-9][a-z0-9._-]*$/.test(name)) {
            status.textContent = w.invalidSol || WI18N.en.invalidSol;
            status.className = "wstatus err";
            return;
          }
          inFlight = true;
          var btn = document.getElementById("wBtn");
          btn.disabled = true;
          status.textContent = w.checking;
          status.className = "wstatus";
          snsResolve(name).then(function (addr) {
            if (!addr) {
              status.textContent = w.invalidSol || WI18N.en.invalidSol;
              status.className = "wstatus err";
              inFlight = false;
              btn.disabled = false;
              return;
            }
            runWalletCheck(addr, name + ".sol");
          });
          return;
        }
        if (!isValidSolanaAddress(raw)) {
          status.textContent = w.invalidAddr;
          status.className = "wstatus err";
          return;
        }
        runWalletCheck(raw, null);
      });

      /* ——— Shareable card link + watchlist ———
         A shared link carries ?wallet=<address>&x=<username>; opening it
         fills the checker and runs it. The watchlist lives only in this
         browser's localStorage. */
      function cardLink() {
        if (!lastWallet) return location.href;
        var u = location.origin + location.pathname + "?wallet=" + encodeURIComponent(lastWallet.addr);
        if (lastWallet.x) u += "&x=" + encodeURIComponent(lastWallet.x.username);
        return u;
      }
      var hcCopyEl = document.getElementById("hcCopy");
      if (hcCopyEl) hcCopyEl.addEventListener("click", function () {
        var btn = this;
        var c = cdict();
        var done = function () {
          btn.textContent = c.copied || CARD_I18N.en.copied;
          setTimeout(function () { btn.textContent = c.copyLink || CARD_I18N.en.copyLink; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cardLink()).then(done).catch(function () { window.prompt("Copy this link:", cardLink()); });
        } else {
          window.prompt("Copy this link:", cardLink());
        }
      });
      (function () {
        try {
          var q = new URLSearchParams(location.search);
          var w = (q.get("wallet") || "").trim();
          var x = (q.get("x") || "").trim().replace(/^@/, "");
          if (w && (isValidSolanaAddress(w) || /\.sol$/i.test(w))) {
            checkAddressFromUi(w, /^[A-Za-z0-9_]{1,15}$/.test(x) ? x : "");
          }
        } catch (e) { /* malformed query — ignore */ }
      })();
      var WL_KEY = "rku-watchlist";
      function wlLoad() {
        try { var v = JSON.parse(localStorage.getItem(WL_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
      }
      function wlSave(list) {
        try { localStorage.setItem(WL_KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
      }
      function wlIsSaved(addr) {
        return wlLoad().some(function (it) { return it && it.addr === addr; });
      }
      function renderWatchlist() {
        var wrap = document.getElementById("watchlist");
        var box = document.getElementById("wlChips");
        if (!wrap || !box) return;
        var list = wlLoad();
        while (box.firstChild) box.removeChild(box.firstChild);
        wrap.hidden = !list.length;
        list.forEach(function (it) {
          if (!it || !it.addr) return;
          var chip = document.createElement("span");
          chip.className = "wl-chip";
          var go = document.createElement("button");
          go.type = "button";
          go.className = "wl-go mono";
          go.textContent = maskAddr(it.addr) + (it.x ? " · @" + it.x : "");
          go.addEventListener("click", function () { checkAddressFromUi(it.addr, it.x || ""); });
          var rm = document.createElement("button");
          rm.type = "button";
          rm.className = "wl-x";
          rm.textContent = "×";
          rm.setAttribute("aria-label", "Remove");
          rm.addEventListener("click", function () {
            wlSave(wlLoad().filter(function (o) { return o.addr !== it.addr; }));
            renderWatchlist();
            if (lastWallet) renderCard();
          });
          chip.appendChild(go);
          chip.appendChild(rm);
          box.appendChild(chip);
        });
      }
      var hcWatchEl = document.getElementById("hcWatch");
      if (hcWatchEl) hcWatchEl.addEventListener("click", function () {
        if (!lastWallet) return;
        var list = wlLoad();
        if (wlIsSaved(lastWallet.addr)) {
          list = list.filter(function (o) { return o.addr !== lastWallet.addr; });
        } else {
          list.push({ addr: lastWallet.addr, x: lastWallet.x ? lastWallet.x.username : "" });
        }
        wlSave(list);
        renderWatchlist();
        renderCard();
      });
      renderWatchlist();

      /* ——— Live data + local-time badges + total holder score ———
         Stats start from the baked snapshot, then refresh live:
         DefiLlama (TVL, history, SOL staked) and Solana RPC
         (supply, holders). Any failure keeps the snapshot value.
         Times render in the visitor's own timezone. */
      var liveState = { live: false, at: 0 };
      var SNAP_TS = Date.UTC(2026, 10, 25, 16, 36, 0); /* 25 Nov 2026 23:36 WIB */
      function fmtLocalTime(ts) {
        try {
          return new Intl.DateTimeFormat(LOCALES[curLang] || "en-US", {
            day: "numeric", month: "short", year: "numeric",
            hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short"
          }).format(new Date(ts));
        } catch (e) { return new Date(ts).toLocaleString(); }
      }
      function updateBadges() {
        var d = dict();
        var badge = document.getElementById("snapBadge");
        var foot = document.getElementById("footerSnap");
        if (!badge || !foot) return;
        if (liveState.live) {
          badge.textContent = d.liveBadge || "Live";
          foot.textContent = (d.liveBadge || "Live") + " · " + fmtLocalTime(liveState.at);
        } else {
          badge.textContent = d.snapBadge;
          foot.textContent = d.snapBadge + " · " + fmtLocalTime(SNAP_TS);
        }
      }
      /* Total holder score: seeded from an exact offline integration
         of every holder's balance-days (SNAP.totalScore at
         SNAP.scoreAsOf), then accumulated incrementally — each render
         adds currentSupply × elapsedDays since the previous render,
         so supply changes are never applied retroactively. */
      var scoreAcc = { acc: null, last: 0 };
      function scoreNow() {
        if (!SNAP.totalScore || !SNAP.scoreAsOf) return 0;
        var now = Date.now();
        if (scoreAcc.acc === null) {
          scoreAcc.acc = SNAP.totalScore + SNAP.supply * Math.max(0, (now - SNAP.scoreAsOf) / 86400000);
          scoreAcc.last = now;
        } else {
          scoreAcc.acc += SNAP.supply * Math.max(0, (now - scoreAcc.last) / 86400000);
          scoreAcc.last = now;
        }
        return scoreAcc.acc;
      }
      function renderScore() {
        var txt = SNAP.totalScore ? fmtInt(Math.round(scoreNow())) : "—";
        var el = document.getElementById("statScore");
        if (el) el.textContent = txt;
        setTxt("dashScore", txt);
      }
      function pad2(n) { return (n < 10 ? "0" : "") + n; }
      function fetchLive() {
        /* Live prices + pool data via the same-origin price function
           (SOL/USD from Jupiter; staked SOL + TVL series from
           DefiLlama's on-chain adapter). Direct third-party fetches
           are blocked by this page's CSP, hence the proxy. */
        fetch("/.netlify/functions/price")
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j) return;
            if (typeof j.solUSD === "number" && j.solUSD > 0) SNAP.solUSD = j.solUSD;
            if (typeof j.stakedSOL === "number" && j.stakedSOL > 0) SNAP.stakedSOL = j.stakedSOL;
            if (j.validator && typeof j.validator === "object") SNAP.validator = j.validator;
            if (Array.isArray(j.series) && j.series.length) {
              TVL = j.series;
              SNAP.tvlUSD = j.series[j.series.length - 1][1];
              var ath = j.series[0];
              j.series.forEach(function (p) { if (p[1] > ath[1]) ath = p; });
              SNAP.athUSD = ath[1];
              SNAP.athISO = ath[0];
              renderChart();
            }
            liveState.live = true;
            liveState.at = Date.now();
            renderNumbers();
            updateBadges();
            if (typeof lastWallet !== "undefined" && lastWallet) { renderWalletResult(); renderCard(); }
            if (document.getElementById("loopCap")) updateLoopCalc();
          }).catch(function () {});
        rpcCall("getTokenSupply", [RKU_MINT]).then(function (res) {
          if (res && res.value && typeof res.value.uiAmount === "number") {
            SNAP.supply = res.value.uiAmount;
            liveState.live = true;
            liveState.at = Date.now();
            renderNumbers();
            updateBadges();
          }
        }).catch(function () {});
        rpcCall("getProgramAccounts", [TOKEN_PROGRAM, {
          encoding: "jsonParsed",
          filters: [{ dataSize: 165 }, { memcmp: { offset: 0, bytes: RKU_MINT } }]
        }], 30000).then(function (res) {
          if (!Array.isArray(res)) return;
          var owners = {};
          res.forEach(function (item) {
            try {
              var info = item.account.data.parsed.info;
              if (tokenUiAmount(info.tokenAmount) > 0) owners[info.owner] = 1;
            } catch (e) {}
          });
          var n = Object.keys(owners).length;
          if (n > 0) { SNAP.holders = n; renderNumbers(); }
        }).catch(function () {});
      }

      /* ——— Latest stakes feed, validator blocks, loop calculator ——— */
      function timeAgo(ts) {
        if (!ts) return "—";
        var sec = Math.max(0, Math.floor(Date.now() / 1000 - ts));
        if (sec < 60) return sec + "s ago";
        var m = Math.floor(sec / 60);
        if (m < 60) return m + "m ago";
        var h = Math.floor(m / 60);
        if (h < 24) return h + "h ago";
        return Math.floor(h / 24) + "d ago";
      }
      function td(text, cls) {
        var el = document.createElement("td");
        if (cls) el.className = cls;
        el.textContent = text;
        return el;
      }
      function fetchStakes() {
        var d = dict();
        var status = document.getElementById("stakesStatus");
        var body = document.getElementById("stakesBody");
        if (!body) return;
        if (!body.children.length) status.textContent = d.stakesLoading || I18N.en.stakesLoading;
        fetch("/.netlify/functions/stakes")
          .then(function (r) { return r.json(); })
          .then(function (j) {
            var rows = (j && Array.isArray(j.stakes)) ? j.stakes : [];
            body.textContent = "";
            if (!rows.length) { status.textContent = d.stakesEmpty || I18N.en.stakesEmpty; return; }
            status.textContent = "";
            rows.forEach(function (st) {
              var tr = document.createElement("tr");
              var typeTd = document.createElement("td");
              var badge = document.createElement("span");
              badge.className = "feed-badge" + (st.type === "STAKE" ? " stake" : "");
              badge.textContent = st.type;
              typeTd.appendChild(badge);
              tr.appendChild(typeTd);
              tr.appendChild(td(nf({ minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(st.amount) + " $rkuSOL", "mono"));
              tr.appendChild(td(st.wallet ? maskAddr(st.wallet) : "—", "mono"));
              tr.appendChild(td(timeAgo(st.blockTime)));
              var txTd = document.createElement("td");
              var a = document.createElement("a");
              a.href = "https://solscan.io/tx/" + st.sig;
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              a.textContent = "Solscan ↗";
              txTd.appendChild(a);
              tr.appendChild(txTd);
              body.appendChild(tr);
            });
          })
          .catch(function () { status.textContent = d.stakesEmpty || I18N.en.stakesEmpty; });
      }
      function fetchValidator() {
        var d = dict();
        var status = document.getElementById("valStatus");
        var body = document.getElementById("blocksBody");
        if (!body) return;
        if (!body.children.length) status.textContent = d.valLoading || I18N.en.valLoading;
        fetch("/.netlify/functions/validator")
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j || j.error) { status.textContent = d.valEmpty || I18N.en.valEmpty; return; }
            document.getElementById("valEpoch").textContent = fmtInt(j.epoch || 0);
            document.getElementById("valLeader").textContent = fmtInt(j.leaderSlotsDone || 0);
            document.getElementById("valBlocks").textContent = fmtInt(j.blocksProduced || 0);
            document.getElementById("valSkip").textContent = nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(j.skipRate || 0) + "%";
            document.getElementById("valAvgFee").textContent = typeof j.avgFeeSOL === "number" ? nf({ minimumFractionDigits: 5, maximumFractionDigits: 5 }).format(j.avgFeeSOL) + " SOL" : "—";
            document.getElementById("valAvgTx").textContent = typeof j.avgTxs === "number" ? fmtInt(j.avgTxs) : "—";
            var rows = Array.isArray(j.recentBlocks) ? j.recentBlocks : [];
            body.textContent = "";
            if (!rows.length) { status.textContent = d.valEmpty || I18N.en.valEmpty; return; }
            status.textContent = "";
            rows.forEach(function (b) {
              var tr = document.createElement("tr");
              tr.appendChild(td("#" + fmtInt(b.slot), "mono"));
              tr.appendChild(td(b.blockTime ? new Date(b.blockTime * 1000).toISOString().replace("T", " ").slice(11, 19) + " UTC" : "—"));
              tr.appendChild(td(fmtInt(b.txCount), "mono"));
              tr.appendChild(td(nf({ minimumFractionDigits: 5, maximumFractionDigits: 5 }).format(b.feeSOL) + " SOL", "mono"));
              var linkTd = document.createElement("td");
              var a = document.createElement("a");
              a.href = "https://solscan.io/block/" + b.slot;
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              a.textContent = "Solscan ↗";
              linkTd.appendChild(a);
              tr.appendChild(linkTd);
              body.appendChild(tr);
            });
          })
          .catch(function () { status.textContent = d.valEmpty || I18N.en.valEmpty; });
      }
      function updateLoopCalc() {
        var d = dict();
        var cap = Math.max(0, parseFloat(document.getElementById("loopCap").value) || 0);
        var lstApy = parseFloat(document.getElementById("loopLstApy").value) || 0;
        var borApy = parseFloat(document.getElementById("loopBorApy").value) || 0;
        var lev = parseFloat(document.getElementById("loopLev").value) || 1;
        var totalCol = cap * lev;
        var totalDebt = totalCol - cap;
        var ltv = lev > 1 ? (totalDebt / totalCol) * 100 : 0;
        var netApy = (lstApy * lev) - (borApy * (lev - 1));
        var gross = totalCol * (lstApy / 100);
        var cost = totalDebt * (borApy / 100);
        var yearly = gross - cost;
        var buffer = lev > 1 ? Math.max(0, (1 - (totalDebt / (totalCol * 0.80))) * 100) : null;
        var f2 = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
        document.getElementById("loopLevVal").textContent = nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(lev) + "×";
        document.getElementById("loopLtvVal").textContent = nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(ltv) + "%";
        document.getElementById("loopNet").textContent = nf(f2).format(netApy) + "%";
        document.getElementById("loopYearly").textContent = nf(f2).format(yearly) + " SOL";
        document.getElementById("loopYearlyUsd").textContent = SNAP.solUSD ? "~$" + nf(f2).format(yearly * SNAP.solUSD) + " / year" : "";
        document.getElementById("loopBuffer").textContent = buffer === null ? "—" : nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(buffer) + "%";
        document.getElementById("loopCol").textContent = nf(f2).format(totalCol) + " SOL";
        document.getElementById("loopDebt").textContent = nf(f2).format(totalDebt) + " SOL";
        document.getElementById("loopGross").textContent = "+" + nf(f2).format(gross) + " SOL";
        document.getElementById("loopCost").textContent = "-" + nf(f2).format(cost) + " SOL";
        var spread = lstApy - borApy;
        var badge = document.getElementById("spreadBadge");
        badge.textContent = (spread >= 0 ? (d.loopSpreadPos || I18N.en.loopSpreadPos) + ": +" : (d.loopSpreadNeg || I18N.en.loopSpreadNeg) + ": ") + nf(f2).format(spread) + "%";
        document.getElementById("loopWarn").hidden = spread >= 0;
      }
      function initLoopCalc() {
        if (!document.getElementById("loopCap")) return;
        var lst = document.getElementById("loopLstApy");
        if (lst) lst.value = SNAP.apy.toFixed(2);
        /* Live SOL borrow APY from Kamino's main market; the input stays
           editable and keeps its default if the fetch fails. */
        fetch("https://api.kamino.finance/kamino-market/7u3HeHxYDLhnCoErrtycNokbQYbWGzLs6JSDqGAv5PfF/reserves/metrics")
          .then(function (r) { return r.json(); })
          .then(function (rows) {
            if (!Array.isArray(rows)) return;
            var sol = rows.find(function (x) { return x && x.liquidityToken === "SOL" && parseFloat(x.borrowApy) > 0; });
            var bor = document.getElementById("loopBorApy");
            if (sol && bor) { bor.value = (parseFloat(sol.borrowApy) * 100).toFixed(2); updateLoopCalc(); }
          })
          .catch(function () {});
        ["loopCap", "loopLstApy", "loopBorApy", "loopLev"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.addEventListener("input", updateLoopCalc);
        });
        updateLoopCalc();
      }

      /* Highlight the nav link of the section currently in view. */
      (function () {
        var links = {};
        document.querySelectorAll(".mainnav a").forEach(function (a) {
          var hash = (a.getAttribute("href") || "").split("#")[1];
          if (hash) links[hash] = a;
        });
        var targets = [];
        Object.keys(links).forEach(function (id) {
          var el = document.getElementById(id);
          if (el) targets.push(el.closest("section") || el);
        });
        if (!("IntersectionObserver" in window) || !targets.length) return;
        var obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            var h = en.target.querySelector("h2[id]") || en.target;
            Object.keys(links).forEach(function (id) {
              links[id].classList.toggle("active", id === h.id || (id === "top" && en.target.id === "top"));
            });
          });
        }, { rootMargin: "-40% 0px -55% 0px" });
        targets.forEach(function (t) { obs.observe(t); });
      })();

      applyLang("en");
      fetchLive();
      fetchStakes();
      fetchValidator();
      fetchDashStakes();
      loadDashHolders();
      initLoopCalc();
      setInterval(renderScore, 5000);
      setInterval(fetchLive, 60000);
      setInterval(fetchStakes, 60000);
      setInterval(fetchValidator, 60000);
      setInterval(fetchDashStakes, 60000);
      setInterval(dashLiveBalances, 60000);
