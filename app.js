/* Waddih — وضّح. Local photo enlarger. No upload, no account, no watermark. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var STR = {
    en: {
      brand: 'Waddih', h1: 'Enlarge a photo without inventing what was never there',
      sub: '2× or 4×, on your own phone or laptop. Nothing is uploaded, nothing is charged, nothing is watermarked.',
      b1: 'No upload', b2: 'No account', b3: 'No watermark', b4: 'No credits', b5: 'Works offline',
      pick: 'Choose photos', demo: 'Try the example photo',
      dropHint: 'JPG, PNG or WebP. HEIC works on iPhone. If a file will not open, it is HEIC on Android: export it as JPG. You can also drop files here or paste with Ctrl+V.',
      before: 'Before', after: 'After', compare: 'Before and after comparison',
      fit: 'Fit to screen', actual: 'Real pixels', clarity: 'Clarity', rotate: 'Rotate 90°',
      clarityHint: 'Clarity on: sharpness 30, no smoothing.',
      mode: 'Mode', faithful: 'Faithful', creative: 'Creative', scale: 'Enlarge',
      format: 'Format', fmtAuto: 'Keep the original format',
      denoise: 'Denoise', sharpen: 'Sharpen', faceSafe: 'Face-safe smoothing',
      brightness: 'Brightness', contrast: 'Contrast', quality: 'File quality',
      process: 'Enlarge this photo', download: 'Download',
      exifNote: 'Saved files carry no EXIF and no GPS data: the browser cannot copy them through. Your location stays out of the photo.',
      batchTitle: 'Your photos', processAll: 'Enlarge all', downloadAll: 'Download all',
      limitsTitle: 'What this app can and cannot do',
      footer: 'Runs on your device. Made to be free for good.',
      modeHintFaithful: 'Faithful enlarges exactly what the camera recorded: no redrawing, nothing invented. Sharpness starts at zero; raise it if you want harder edges.',
      modeHintCreative: 'Creative adds texture and micro-contrast. It looks richer, and it may differ from the original. Never use it on documents, text or ID photos.',
      l1: 'Faithful means faithful: it enlarges what the photo recorded and sharpens real edges. It does not invent faces, letters or logos, and it cannot bring back detail the camera never captured.',
      l2: 'A blurry face stays a soft face, only bigger and cleaner. A 4× enlargement of a tiny photo is not the same as a photo taken at that size.',
      l3: 'Creative mode rebuilds texture, so it can change fine detail. Keep it away from documents, text, ID cards and product labels.',
      l4: 'No AI model is downloaded: the work is a precise resampling filter plus edge-aware sharpening, run on your graphics chip. That is why it is instant, free and private.',
      l5: 'This device holds up to {max} megapixels of output. Larger requests are capped, and the app tells you what it used.',
      l6: 'Everything runs in the page. After the first load the app needs no connection at all, and no photo ever leaves this device.',
      metaIn: 'Source', metaOut: 'Output', metaFile: 'File', metaTime: 'Took',
      stPending: 'Waiting', stWorking: 'Working…',
      outInfoStale: 'Settings changed. Press “Enlarge this photo” to apply them.', stDone: 'Done', stFail: 'Failed',
      outReady: 'Ready: {dims}, {size}.',
      outCap: 'Capped at {scale}× to stay inside this device’s {max} MP limit.',
      outWorking: 'Working on it…',
      outProgress: 'Working on a large photo… {pct}%',
      tDone: 'Done.', tNoItems: 'Choose a photo first.', tZip: 'Zipped {n} photos.',
      tBig: 'That photo is too large to open here.', tOne: 'Add at least two photos to use this.',
      tFailed: 'That file could not be opened.', tSaved: 'Saved to your downloads.',
      tCap: 'Capped at {scale}×: this device handles up to {max} MP.',
      open: 'Open', remove: 'Remove',
      share: 'Share', copy: 'Copy image',
      tCopied: 'Copied. Paste it into the chat or app you want.',
      tShareFail: 'Sharing is not available here, so the photo was downloaded instead.',
      tHeic: 'This browser cannot open HEIC photos. On Android, export the photo as JPG first; HEIC opens in Safari on iPhone.',
      k4: '4K',
      hintBig: 'That is a ×{f} enlargement. You get the size you asked for, but no new detail: a small photo stays soft, only bigger and cleaner.',
      tAlready4k: 'This photo is already 4K or wider, so it keeps its own size.',
      tFailSave: 'This device could not save the enlarged photo. Try 2× or a smaller photo.',
      tDemoFail: 'The example photo could not be loaded. Check your connection and try again.',
      outKept: 'Saved exactly as it is: {dims}, {size}. The photo is already 4K or wider, so nothing is re-encoded and nothing is lost.',
      tEmpty: 'This photo came back empty on this device, so it was not saved. Try 2× or a smaller photo.',
      outRefused: 'The full size could not be rendered on this device, so the photo was made at {scale}×.',
      langLabel: 'Language', preview: 'Preview',
      titleTag: 'Waddih — enlarge photos without inventing detail',
      metaDesc: 'Free photo enlarger that runs on your own device. 2x and 4x, no upload, no account, no watermark, no credits.'
    },
    fr: {
      brand: 'Waddih', h1: 'Agrandissez une photo sans inventer ce qui n’a jamais existé',
      sub: '2× ou 4×, sur votre téléphone ou votre ordinateur. Rien n’est envoyé, rien n’est facturé, aucun filigrane.',
      b1: 'Sans envoi', b2: 'Sans compte', b3: 'Sans filigrane', b4: 'Sans crédits', b5: 'Hors ligne',
      pick: 'Choisir des photos', demo: 'Essayer la photo d’exemple',
      dropHint: 'JPG, PNG ou WebP. Le HEIC marche sur iPhone. Si un fichier ne s’ouvre pas, c’est du HEIC sous Android : exportez-le en JPG. Vous pouvez aussi déposer les fichiers ici ou coller avec Ctrl+V.',
      before: 'Avant', after: 'Après', compare: 'Comparaison avant / après',
      fit: 'Ajuster à l’écran', actual: 'Pixels réels', clarity: 'Netteté', rotate: 'Pivoter 90°',
      clarityHint: 'Netteté activée : netteté 30, aucun lissage.',
      mode: 'Mode', faithful: 'Fidèle', creative: 'Créatif', scale: 'Agrandir',
      format: 'Format', fmtAuto: 'Garder le format d’origine',
      denoise: 'Réduction du bruit', sharpen: 'Netteté', faceSafe: 'Lissage des visages',
      brightness: 'Luminosité', contrast: 'Contraste', quality: 'Qualité du fichier',
      process: 'Agrandir cette photo', download: 'Télécharger',
      exifNote: 'Les fichiers enregistrés ne contiennent ni EXIF ni données GPS : le navigateur ne peut pas les recopier. Votre position reste hors de la photo.',
      batchTitle: 'Vos photos', processAll: 'Tout agrandir', downloadAll: 'Tout télécharger',
      limitsTitle: 'Ce que cette application peut faire, et ne peut pas faire',
      footer: 'Tourne sur votre appareil. Fait pour rester gratuit.',
      modeHintFaithful: 'Fidèle agrandit exactement ce que l’appareil a capté : rien n’est redessiné, rien n’est inventé. La netteté part de zéro ; montez-la si vous voulez des bords plus durs.',
      modeHintCreative: 'Créatif ajoute de la texture et du micro-contraste. Le rendu est plus riche, et il peut s’écarter de l’original. À éviter sur les documents, le texte et les photos d’identité.',
      l1: 'Fidèle veut dire fidèle : l’appli agrandit ce que la photo a enregistré et affine les vrais contours. Elle n’invente ni visage, ni lettre, ni logo, et elle ne peut pas retrouver un détail que l’appareil n’a jamais capté.',
      l2: 'Un visage flou reste un visage doux, seulement plus grand et plus propre. Un agrandissement 4× d’une petite photo ne vaut pas une photo prise à cette taille.',
      l3: 'Le mode créatif reconstruit de la texture, donc il peut modifier le détail fin. Tenez-le loin des documents, du texte, des cartes d’identité et des étiquettes.',
      l4: 'Aucun modèle d’IA n’est téléchargé : le travail est un filtre de rééchantillonnage précis avec un renforcement des contours, exécuté par votre puce graphique. C’est pour ça que c’est instantané, gratuit et privé.',
      l5: 'Cet appareil peut produire jusqu’à {max} mégapixels. Les demandes plus grandes sont plafonnées, et l’appli vous dit ce qu’elle a utilisé.',
      l6: 'Tout se passe dans la page. Après le premier chargement, l’appli n’a besoin d’aucune connexion, et aucune photo ne quitte cet appareil.',
      metaIn: 'Source', metaOut: 'Résultat', metaFile: 'Fichier', metaTime: 'Durée',
      stPending: 'En attente', stWorking: 'En cours…',
      outInfoStale: 'Réglages modifiés. Appuyez sur « Agrandir cette photo » pour les appliquer.', stDone: 'Terminé', stFail: 'Échec',
      outReady: 'Prêt : {dims}, {size}.',
      outCap: 'Plafonné à {scale}× pour rester sous la limite de {max} MP de cet appareil.',
      outWorking: 'Traitement en cours…',
      outProgress: 'Traitement d’une grande photo… {pct} %',
      tDone: 'Terminé.', tNoItems: 'Choisissez d’abord une photo.', tZip: '{n} photos dans le zip.',
      tBig: 'Cette photo est trop grande pour être ouverte ici.', tOne: 'Ajoutez au moins deux photos pour utiliser ceci.',
      tFailed: 'Ce fichier n’a pas pu être ouvert.', tSaved: 'Enregistré dans vos téléchargements.',
      tCap: 'Plafonné à {scale}× : cet appareil gère jusqu’à {max} MP.',
      open: 'Ouvrir', remove: 'Retirer',
      share: 'Partager', copy: 'Copier l’image',
      tCopied: 'Copié. Collez-le dans la conversation ou l’application voulue.',
      tShareFail: 'Le partage n’est pas disponible ici, la photo a été téléchargée à la place.',
      tHeic: 'Ce navigateur ne peut pas ouvrir les photos HEIC. Sous Android, exportez d’abord la photo en JPG ; le HEIC s’ouvre dans Safari sur iPhone.',
      k4: '4K',
      hintBig: 'C’est un agrandissement ×{f}. Vous obtenez la taille demandée, mais aucun détail nouveau : une petite photo reste douce, seulement plus grande et plus propre.',
      tAlready4k: 'Cette photo fait déjà 4K ou plus : elle garde sa propre taille.',
      tFailSave: 'Cet appareil n’a pas pu enregistrer la photo agrandie. Essayez 2× ou une photo plus petite.',
      tDemoFail: 'La photo d’exemple n’a pas pu être chargée. Vérifiez votre connexion et réessayez.',
      outKept: 'Enregistrée telle quelle : {dims}, {size}. La photo fait déjà 4K ou plus : rien n’est réencodé, rien n’est perdu.',
      tEmpty: 'Le résultat est revenu vide sur cet appareil : il n’a pas été enregistré. Essayez 2× ou une photo plus petite.',
      outRefused: 'La taille complète n’a pas pu être rendue sur cet appareil : la photo a été faite en {scale}×.',
      langLabel: 'Langue', preview: 'Aperçu',
      titleTag: 'Waddih — agrandir une photo sans rien inventer',
      metaDesc: 'Agrandissez vos photos sur votre appareil : ×2 ou ×4, sans envoi, sans compte, sans filigrane, sans crédits.'
    },
    ar: {
      brand: 'وضّح', h1: 'كبّر صورتك بلا ما يخترع ليها تفاصيل ما كانتش',
      sub: '×2 ولا ×4، فالتلفون ولا فالحاسوب ديالك. ما كاين لا رفع، لا حساب، لا علامة مائية، لا كريدي.',
      b1: 'بلا رفع', b2: 'بلا حساب', b3: 'بلا علامة مائية', b4: 'بلا كريدي', b5: 'كيخدم بلا أنترنت',
      pick: 'ختار الصور', demo: 'جرّب الصورة النموذج',
      dropHint: 'JPG ولا PNG ولا WebP. HEIC كيخدم فـ iPhone. إذا ملف ما تفتحش، راه HEIC فـ Android:‎ صدّرو JPG. ولا حط الملفات هنا، ولا لصق ب Ctrl+V.',
      before: 'قبل', after: 'بعد', compare: 'مقارنة قبل وبعد',
      fit: 'على قد الشاشة', actual: 'البكسل الحقيقي', clarity: 'وضوح', rotate: 'دوّر 90°',
      clarityHint: 'وضوح مفعّل: الحدّة 30، بلا تنعيم.',
      mode: 'الوضع', faithful: 'أمين', creative: 'إبداعي', scale: 'التكبير',
      format: 'الصيغة', fmtAuto: 'خلي الصيغة الأصلية',
      denoise: 'تنقية التشويش', sharpen: 'الحدّة', faceSafe: 'تنعيم آمن للوجوه',
      brightness: 'الإضاءة', contrast: 'التباين', quality: 'جودة الملف',
      process: 'كبّر هاد الصورة', download: 'تحميل',
      exifNote: 'الملفات المحفوظة ما فيهاش EXIF ولا معلومات GPS:‎ المتصفح ما كيقدرش ينقلها. بلاصتك ما كتدخلش للصورة.',
      batchTitle: 'الصور ديالك', processAll: 'كبّر كلشي', downloadAll: 'حمّل كلشي',
      limitsTitle: 'شنو كيقدر هاد التطبيق و شنو ما كيقدرش',
      footer: 'كيخدم فجهازك. مصنوع باش يبقى مجاني.',
      modeHintFaithful: 'الوضع الأمين كيكبّر بالضبط اللي سجّلو التصوير: ما كاين لا إعادة رسم لا اختراع. الحدّة كتبدا من الصفر؛ زيدها إلا بغيتي حدود أقوى.',
      modeHintCreative: 'الوضع الإبداعي كيزيد الملمس و التباين الدقيق. كيبان أغنى، و ممكن يختلف على الأصل. ما تستعملوش فوثائق ولا نص ولا صور الهوية.',
      l1: 'الأمانة فهاد التطبيق: كيكبّر اللي سجّلته الصورة و كيوضّح الحواف الحقيقية. ما كيخترعش وجوه ولا حروف ولا شعارات، و ما كيقدرش يرجع تفصيل ما سجّلوش التصوير.',
      l2: 'الصورة المشوّشة كتبقى ناعمة، غير كبيرة و نقيّة أكثر. تكبير ×4 لصورة صغيرة ماشي بحال صورة مصوّرة بهاد الحجم.',
      l3: 'الوضع الإبداعي كيعاود يبني الملمس، داكشي علاش ممكن يبدّل التفاصيل الدقيقة. ما تستعملوش مع الوثائق و النص و بطائق الهوية و الملصقات.',
      l4: 'ما كاين حتى موديل ذكاء اصطناعي كيتحمّل: الخدمة هي تكبير دقيق كيوقع داخل الجهاز، كيشتغل على شريحة الرسم ديالك. داكشي علاش سريع، مجاني و خاص.',
      l5: 'هاد الجهاز كيقدر يوصل ل {max} ميغابيكسل فالنتيجة. الصور الكبيرة كتحدّد، و التطبيق كيقول ليك شنو استعمل.',
      l6: 'كلشي كيوقع داخل الصفحة. من بعد أول تحميل، التطبيق ما محتاجش أنترنت، و حتى صورة ما كتخرج من هاد الجهاز.',
      metaIn: 'الأصل', metaOut: 'النتيجة', metaFile: 'الملف', metaTime: 'الوقت',
      stPending: 'كيتسنا', stWorking: 'كيخدم…',
      outInfoStale: 'الضبط تبدّل. ضغط على «كبّر هاد الصورة» باش يتطبّق.', stDone: 'سالا', stFail: 'ما نجحش',
      outReady: 'واجد: {dims}، {size}.',
      outCap: 'تحدّد فـ {scale}× باش يبقى داخل حد {max} ميغابيكسل ديال هاد الجهاز.',
      outWorking: 'كيخدم عليه…',
      outProgress: 'كيخدم على صورة كبيرة… {pct}%',
      tDone: 'سالا.', tNoItems: 'ختار صورة قبل.', tZip: '{n} صور فملف zip.',
      tBig: 'هاد الصورة كبيرة بزاف باش تتفتح هنا.', tOne: 'زيد على الأقل جوج صور باش تستعمل هادشي.',
      tFailed: 'ما قدرناش نفتحو هاد الملف.', tSaved: 'تحفظ فالتنزيلات ديالك.',
      tCap: 'تحدّد فـ {scale}×: هاد الجهاز كيحمّل حتى {max} ميغابيكسل.',
      open: 'فتح', remove: 'حيّد',
      share: 'شارك', copy: 'نسخ الصورة',
      tCopied: 'تنسخ. لصقو فالمحادثة ولا التطبيق لي بغيت.',
      tShareFail: 'المشاركة ما متوفرةش هنا، داكشي علاش الصورة تحمّلت عندك.',
      tHeic: 'هاد المتصفح ما كيقدرش يفتح صور HEIC. فـ Android صدّر الصورة JPG قبل؛ HEIC كيتفتح فـ Safari فـ iPhone.',
      k4: '4K',
      hintBig: 'هاد التكبير ×{f}. الحجم لي طلبتي كيوصّل، و لكن ما كاينش تفصيل جديد: صورة صغيرة كتبقى ناعمة، غير كبيرة و نقيّة أكثر.',
      tAlready4k: 'هاد الصورة راه فيها 4K ولا أكثر، كتبقى بحجمها.',
      tFailSave: 'هاد الجهاز ما قدرش يحفظ الصورة المكبّرة. جرّب ×2 ولا صورة صغيرة.',
      tDemoFail: 'ما قدرناش نحمّلو الصورة النموذج. تحقّق من الأنترنت و عاود جرّب.',
      outKept: 'تحفظات بحال هي: {dims}، {size}. الصورة راه فيها 4K ولا أكثر، داكشي علاش ما كاين لا إعادة ترميز لا خسارة.',
      tEmpty: 'النتيجة رجعات خاوية فهاد الجهاز، داكشي علاش ما تحفظاتش. جرّب ×2 ولا صورة صغيرة.',
      outRefused: 'الحجم الكامل ما قدرش يترندر فهاد الجهاز، داكشي علاش الصورة دارت فـ {scale}×.',
      langLabel: 'اللغة', preview: 'معاينة',
      titleTag: 'وضّح — كبّر صورتك بلا ما يخترع تفاصيل',
      metaDesc: 'كبّر صورتك فجهازك: ×2 ولا ×4، بلا رفع، بلا حساب، بلا علامة مائية، بلا كريدي.'
    }
  };

  /* ---------------- state ---------------- */
  var S = { target: '4k', scale: 2, mode: 'faithful', denoise: 0, sharpen: 0, faceOn: false, faceAmt: 0,
            bright: 0, contrast: 0, quality: 90, fmt: 'auto', zoom: 'fit', zk: 1 };
  var LANG = 'ar';
  var NEEDPICK = false;
  var COARSE = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
  var MAX_MP = COARSE ? 20 : 24;
  var items = [], cur = -1, busy = false;
  var canCopy = !!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem);
  var canShareFiles = (function () {
    try {
      return !!(navigator.canShare && navigator.share &&
        navigator.canShare({ files: [new File([new Uint8Array([1])], 'a.png', { type: 'image/png' })] }));
    } catch (e) { return false; }
  })();

  function t(k, vars) {
    var s = (STR[LANG] && STR[LANG][k]) || STR.en[k] || k;
    if (vars) Object.keys(vars).forEach(function (n) { s = s.split('{' + n + '}').join(vars[n]); });
    return s;
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function fmtBytes(n) { if (!n && n !== 0) return '—'; if (n < 1024) return n + ' B'; if (n < 1048576) return (n / 1024).toFixed(0) + ' KB'; return (n / 1048576).toFixed(n < 10485760 ? 1 : 0) + ' MB'; }
  /* Pixel counts never take a thousands separator: "1.760" reads as one point seven in
     Arabic and French, and a photo size must never be ambiguous. */
  function num(n) { return Number(n).toLocaleString(LANG === 'ar' ? 'ar-MA-u-nu-latn' : LANG === 'fr' ? 'fr-FR' : 'en-US', { useGrouping: false }); }
  var toastT = 0;
  function toast(msg) {
    var e = $('#toast'); e.textContent = msg; e.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove('on'); }, 2600);
  }
  var SV = 2;   /* bump when the defaults change, so saved settings do not keep the old ones */
  function saveLS() { try { var o = {}; Object.keys(S).forEach(function (k) { o[k] = S[k]; }); o.v = SV; localStorage.setItem('waddih.s', JSON.stringify(o)); } catch (e) {} }
  function loadLS() {
    try {
      var raw = localStorage.getItem('waddih.s');
      if (raw) {
        var o = JSON.parse(raw);
        if (o.v === SV) Object.keys(o).forEach(function (k) { if (k in S) S[k] = o[k]; });
        else { try { localStorage.removeItem('waddih.s'); } catch (e2) {} }
      }
      var l = localStorage.getItem('waddih.lang'); if (l && STR[l]) LANG = l;
    } catch (e) {}
    try {
      if (!localStorage.getItem('waddih.lang')) NEEDPICK = true;
    } catch (e3) { NEEDPICK = true; }
  }

  /* ---------------- WebGL pipeline ---------------- */
  var GL = (function () {
    var cv = null, gl = null, p1 = null, p2 = null, buf = null, texSrc = null, texTmp = null, fbo = null, ok = false;
    var lastAvg = 0, byteSum = 0, byteN = 0, curOw = 0, curOh = 0;
    var flat = null, fctx = null, raw = null, rowLen = 0, tmpRow = null;
    var VSS = ['#version 300 es', 'in vec2 aPos; out vec2 vUv;',
      'void main(){ vUv = vec2(aPos.x*0.5+0.5, 0.5 - aPos.y*0.5); gl_Position = vec4(aPos,0.0,1.0); }'].join('\n');
    /* The pre-pass draws into a texture, where v=0 is the bottom row; mirror it there so the
       texture keeps the same orientation as an uploaded image. */
    var VSF = ['#version 300 es', 'in vec2 aPos; out vec2 vUv;',
      'void main(){ vUv = vec2(aPos.x*0.5+0.5, 0.5 + aPos.y*0.5); gl_Position = vec4(aPos,0.0,1.0); }'].join('\n');

    var FS1 = ['#version 300 es', 'precision highp float;', 'in vec2 vUv; out vec4 o;',
      'uniform sampler2D uTex; uniform vec2 uTexel; uniform float uDenoise, uFaceOn, uFaceAmt;',
      'float luma(vec3 c){ return dot(c, vec3(0.299,0.587,0.114)); }',
      'bool isSkin(vec3 c){',
      '  float y = luma(c);',
      '  float cb = -0.168736*c.r - 0.331264*c.g + 0.5*c.b;',
      '  float cr = 0.5*c.r - 0.418688*c.g - 0.081312*c.b;',
      '  return (cr > 0.045 && cr < 0.235 && cb > -0.155 && cb < 0.03 && y > 0.13 && y < 0.97);',
      '}',
      'void main(){',
      '  vec4 t = texture(uTex, vUv);',
      '  vec3 c = t.rgb;',
      '  float a = t.a;',
      '  float amt = uDenoise;',
      '  if (uFaceOn > 0.5 && isSkin(c)) amt = max(amt, uFaceAmt);',
      '  if (amt > 0.004) {',
      '    float sig = mix(0.30, 0.055, clamp(amt, 0.0, 1.0));',
      '    vec3 sum = vec3(0.0); float asum = 0.0; float wsum = 0.0;',
      '    for (int j = -2; j <= 2; j++) {',
      '      for (int i = -2; i <= 2; i++) {',
      '        vec4 s = texture(uTex, vUv + vec2(float(i), float(j)) * uTexel);',
      '        float d = length(s.rgb - c);',
      '        float w = exp(-(d*d) / (2.0*sig*sig)) * exp(-float(i*i + j*j) / 8.0);',
      '        sum += s.rgb * w; asum += s.a * w; wsum += w;',
      '      }',
      '    }',
      '    float m = clamp(amt, 0.0, 1.0) * 0.85;',
      '    c = mix(c, sum / wsum, m);',
      '    a = mix(a, asum / wsum, m);',
      '  }',
      '  o = vec4(c, a);',
      '}'].join('\n');

    var FS2 = ['#version 300 es', 'precision highp float;', 'in vec2 vUv; out vec4 o;',
      'uniform sampler2D uTex; uniform vec2 uSrcSize; uniform vec2 uOutSize;',
      'uniform float uSharpen, uBright, uContrast, uCreative, uOne;',
      'float lz(float x){',
      '  float a = 3.0; x = abs(x);',
      '  if (x < 1e-4) return 1.0;',
      '  if (x >= a) return 0.0;',
      '  float px = 3.14159265358979 * x;',
      '  return a * sin(px) * sin(px / a) / (px * px);',
      '}',
      'void main(){',
      '  vec2 src = vUv * uSrcSize;',
      '  vec2 base = floor(src - 0.5) + 0.5;',
      '  vec3 acc = vec3(0.0); float aacc = 0.0; float ws = 0.0;',
      '  for (int j = -2; j <= 3; j++) {',
      '    for (int i = -2; i <= 3; i++) {',
      '      vec2 off = vec2(float(i), float(j));',
      '      float w = lz(src.x - (base.x + off.x)) * lz(src.y - (base.y + off.y));',
      '      vec2 tc = (base + off) / uSrcSize;',
      '      vec4 smp = texture(uTex, tc);',
      '      acc += smp.rgb * w; aacc += smp.a * w; ws += w;',
      '    }',
      '  }',
      '  vec3 c = acc / ws;',
      '  vec3 bil = texture(uTex, vUv).rgb;',
      '  vec3 d = c - bil;',
      '  float m = max(max(abs(d.r), abs(d.g)), abs(d.b));',
      '  if (m > 1e-5) d *= min(1.0, 0.15 / m);',
      '  float sh = uSharpen * (uCreative > 0.5 ? 1.8 : 1.0);',
      '  float dy = dot(d, vec3(0.2126, 0.7152, 0.0722));',
      '  c += vec3(dy * sh);',
      /* At scale 1 the resampling difference above is zero, so an unsharp mask in
         output pixels carries the sharpening instead. It fades out as the enlargement grows. */
      '  if (uOne > 0.001) {',
      '    vec2 ot2 = 1.0 / uOutSize;',
      '    vec3 b3 = (texture(uTex, vUv + vec2(ot2.x, 0.0)).rgb + texture(uTex, vUv - vec2(ot2.x, 0.0)).rgb',
      '             + texture(uTex, vUv + vec2(0.0, ot2.y)).rgb + texture(uTex, vUv - vec2(0.0, ot2.y)).rgb) * 0.25;',
      '    c += (c - b3) * (uSharpen * 1.6 * uOne);',
      '  }',
      '  if (uCreative > 0.5) {',
      '    vec2 ot = 1.0 / uOutSize;',
      '    vec3 wide = (texture(uTex, vUv + vec2(ot.x*4.0, 0.0)).rgb + texture(uTex, vUv - vec2(ot.x*4.0, 0.0)).rgb',
      '               + texture(uTex, vUv + vec2(0.0, ot.y*4.0)).rgb + texture(uTex, vUv - vec2(0.0, ot.y*4.0)).rgb) * 0.25;',
      '    c += (c - wide) * 0.45 * uSharpen;',
      '    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);',
      '    c += (n - 0.5) * (0.012 + 0.05 * clamp(m * 4.0, 0.0, 1.0));',
      '  }',
      '  c = (c - 0.5) * uContrast + 0.5;',
      '  c *= uBright;',
      '  float alpha = clamp(aacc / ws, 0.0, 1.0);',
      /* the texture is filtered premultiplied, so divide back out to straight alpha */
      '  if (alpha > 0.0001) c /= alpha;',
      '  o = vec4(clamp(c, 0.0, 1.0), alpha);',
      '}'].join('\n');

    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    function prog(fs, vssrc) {
      var p = gl.createProgram(), v = sh(gl.VERTEX_SHADER, vssrc || VSS), f = sh(gl.FRAGMENT_SHADER, fs);
      if (!v || !f) return null;
      gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(p)); return null; }
      return p;
    }
    function uni(p, names) { var o = {}; names.forEach(function (n) { o[n] = gl.getUniformLocation(p, n); }); return o; }

    function init() {
      if (ok) return true;
      cv = document.createElement('canvas');
      gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: false, alpha: true });
      if (!gl) return false;
      p1 = prog(FS1, VSF); p2 = prog(FS2, VSS);
      if (!p1 || !p2) return false;
      p1.u = uni(p1, ['uTex', 'uTexel', 'uDenoise', 'uFaceOn', 'uFaceAmt']);
      p2.u = uni(p2, ['uTex', 'uSrcSize', 'uOutSize', 'uSharpen', 'uBright', 'uContrast', 'uCreative', 'uOne']);
      buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      texSrc = gl.createTexture(); texTmp = gl.createTexture(); fbo = gl.createFramebuffer();
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      ok = true; return true;
    }
    function bindTex(tex, src, w, h) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
    function draw(p) {
      gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      var a = gl.getAttribLocation(p, 'aPos');
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    return {
      maxTex: function () { if (!init()) return 0; return gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096; },
      maxView: function () {
        if (!init()) return 4096;
        var v = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
        return (v && v[0] ? Math.min(v[0], v[1]) : 4096);
      },
      lastAvg: function () { return lastAvg; },
      /* The output is drawn in horizontal bands, one task turn each, so the page keeps
         painting between them and a long pass can show how far it has got. */
      beginRun: function (bmp, sw, shh, ow, oh) {
        if (!init()) return false;
        lastAvg = 0; byteSum = 0; byteN = 0; curOw = ow; curOh = oh;
        var maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096;
        if (sw > maxTex || shh > maxTex || ow > maxTex || oh > maxTex) return false;
        bindTex(texSrc, bmp);
        var srcTex = texSrc, sW = sw, sH = shh;
        var needPre = (S.denoise > 0.5) || (S.faceOn && S.faceAmt > 0);
        if (needPre) {
          bindTex(texTmp, null, sw, shh);
          gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texTmp, 0);
          gl.viewport(0, 0, sw, shh);
          gl.useProgram(p1);
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texSrc);
          gl.uniform1i(p1.u.uTex, 0);
          gl.uniform2f(p1.u.uTexel, 1 / sw, 1 / shh);
          gl.uniform1f(p1.u.uDenoise, S.denoise / 100);
          gl.uniform1f(p1.u.uFaceOn, S.faceOn ? 1 : 0);
          gl.uniform1f(p1.u.uFaceAmt, (S.faceAmt / 100) * 0.9);
          draw(p1);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          srcTex = texTmp;
        }
        cv.width = ow; cv.height = oh;
        gl.viewport(0, 0, ow, oh);
        gl.useProgram(p2);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, srcTex);
        gl.uniform1i(p2.u.uTex, 0);
        gl.uniform2f(p2.u.uSrcSize, sW, sH);
        gl.uniform2f(p2.u.uOutSize, ow, oh);
        gl.uniform1f(p2.u.uSharpen, S.sharpen / 100);
        gl.uniform1f(p2.u.uBright, 1 + S.bright / 100);
        gl.uniform1f(p2.u.uContrast, 1 + S.contrast / 100);
        gl.uniform1f(p2.u.uCreative, S.mode === 'creative' ? 1 : 0);
        gl.uniform1f(p2.u.uOne, clamp(1 - (ow / sW - 1), 0, 1));
        gl.enable(gl.SCISSOR_TEST);
        flat = document.createElement('canvas');
        flat.width = ow; flat.height = oh;
        fctx = flat.getContext('2d');
        raw = new Uint8Array(ow * Math.max(1, Math.min(oh, Math.floor(3.2e6 / ow))) * 4);
        rowLen = ow * 4; tmpRow = new Uint8Array(rowLen);
        return true;
      },
      runBand: function (y0, hh) {
        gl.scissor(0, y0, curOw, hh);
        draw(p2);
        gl.readPixels(0, y0, curOw, hh, gl.RGBA, gl.UNSIGNED_BYTE, raw);
        for (var y = 0; y < (hh >> 1); y++) {
          var top = y * rowLen, bot = (hh - 1 - y) * rowLen;
          tmpRow.set(raw.subarray(top, top + rowLen));
          raw.set(raw.subarray(bot, bot + rowLen), top);
          raw.set(tmpRow, bot);
        }
        fctx.putImageData(new ImageData(new Uint8ClampedArray(raw.buffer, 0, curOw * hh * 4), curOw, hh), 0, curOh - y0 - hh);
        for (var sc = 0; sc < curOw * hh * 4; sc += 16) { byteSum += raw[sc]; byteN++; }
        return y0 + hh;
      },
      endRun: function () {
        gl.disable(gl.SCISSOR_TEST);
        lastAvg = byteN ? byteSum / byteN : 0;
        var out = flat; flat = null; fctx = null; raw = null;
        return out;
      }
    };
  })();

  /* Reading pixels back from a canvas is not reliable for a very large source, but a
     decode-time resize always is. Both the photo and the result are measured this way. */
  function blobLuma(blob) {
    if (!blob || !window.createImageBitmap) return Promise.resolve(-1);
    return createImageBitmap(blob, { resizeWidth: 64, resizeHeight: 64 })
      .then(function (bm) {
        var c = document.createElement('canvas'); c.width = 64; c.height = 64;
        var x = c.getContext('2d'); x.drawImage(bm, 0, 0, 64, 64);
        var d = x.getImageData(0, 0, 64, 64).data, s = 0;
        for (var i = 0; i < d.length; i += 4) s += (d[i] + d[i + 1] + d[i + 2]) / 3;
        if (bm.close) { try { bm.close(); } catch (e) {} }
        return s / (64 * 64);
      }).catch(function () { return -1; });
  }
  function sampleSum(src, w, h) {
    try {
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d'); x.drawImage(src, 0, 0, w, h);
      var d = x.getImageData(0, 0, w, h).data, sum = 0;
      for (var i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2] + d[i + 3];
      return sum;
    } catch (e) { return -1; }
  }
  /* ---------------- fallback (no WebGL2) ---------------- */
  function upscale2D(bmp, sw, shh, ow, oh) {
    var cur2 = document.createElement('canvas'); cur2.width = sw; cur2.height = shh;
    cur2.getContext('2d').drawImage(bmp, 0, 0);
    var cw = sw, chh = shh;
    while (cw < ow && cw * 2 <= ow * 1.05) {
      var nw = Math.min(ow, cw * 2), nh = Math.min(oh, chh * 2);
      var n = document.createElement('canvas'); n.width = nw; n.height = nh;
      var nx = n.getContext('2d'); nx.imageSmoothingEnabled = true; nx.imageSmoothingQuality = 'high';
      nx.drawImage(cur2, 0, 0, nw, nh);
      cur2 = n; cw = nw; chh = nh;
    }
    var out = document.createElement('canvas'); out.width = ow; out.height = oh;
    var ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cur2, 0, 0, ow, oh);
    if (ow * oh <= 9e6) {
      var id = ctx.getImageData(0, 0, ow, oh), d = id.data, o2 = new Uint8ClampedArray(d.length);
      var amt = S.sharpen / 100, br = 1 + S.bright / 100, co = 1 + S.contrast / 100;
      for (var y = 0; y < oh; y++) {
        for (var x = 0; x < ow; x++) {
          var i = (y * ow + x) * 4;
          for (var k = 0; k < 3; k++) {
            var s = 0, n2 = 0;
            for (var dy = -1; dy <= 1; dy++) {
              var yy = y + dy; if (yy < 0 || yy >= oh) continue;
              for (var dx = -1; dx <= 1; dx++) {
                var xx = x + dx; if (xx < 0 || xx >= ow) continue;
                s += d[(yy * ow + xx) * 4 + k]; n2++;
              }
            }
            var c = d[i + k], b = s / n2;
            var v = c + (c - b) * amt;
            v = (v / 255 - 0.5) * co + 0.5; v = v * br * 255;
            o2[i + k] = v < 0 ? 0 : v > 255 ? 255 : v;
          }
          o2[i + 3] = d[i + 3];
        }
      }
      ctx.putImageData(new ImageData(o2, ow, oh), 0, 0);
    }
    return out;
  }

  /* ---------------- image plumbing ---------------- */
  var HAS_GL = false;
  function toBlob(canvas, mime, q) {
    return new Promise(function (res) {
      if (canvas.toBlob) canvas.toBlob(function (b) { res(b); }, mime, q);
      else {
        var d = canvas.toDataURL(mime, q), bin = atob(d.split(',')[1]), u = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        res(new Blob([u], { type: mime }));
      }
    });
  }
  function mimeFor(it) {
    if (S.fmt !== 'auto') return S.fmt;
    var m = (it.type || '').toLowerCase();
    if (m === 'image/jpeg' || m === 'image/png' || m === 'image/webp') return m;
    return 'image/png';
  }
  function extFor(mime) { return mime === 'image/jpeg' ? 'jpg' : mime === 'image/webp' ? 'webp' : 'png'; }
  function baseName(n) { return (n || 'photo').replace(/\.[^.]+$/, '').slice(0, 60) || 'photo'; }
  function outName(it) {
    var mime = (it.blob && it.blob.type) || 'image/png';
    var sc = Math.round((it.effScale || S.scale) * 100) / 100;
    return baseName(it.name) + (it.k4 ? '-4k' : '-x' + sc) + '.' + extFor(mime);
  }
  function shareResult(it) {
    var blob = it.blob; if (!blob) return;
    var mime = blob.type || 'image/png', name = outName(it);
    var file;
    try { file = new File([blob], name, { type: mime }); } catch (e) { file = null; }
    if (file && canShareFiles) {
      navigator.share({ files: [file], title: t('brand') }).catch(function () {});
      return;
    }
    if (canCopy && window.ClipboardItem) {
      navigator.clipboard.write([new ClipboardItem({ [mime]: blob })]).then(function () {
        toast(t('tCopied'));
      }, function () { download(blob, name); toast(t('tShareFail')); });
      return;
    }
    download(blob, name);
    toast(t('tShareFail'));
  }
  function syncShare() {
    var b = $('#btnShare'); if (!b) return;
    var it = items[cur];
    b.hidden = !(canShareFiles || canCopy) || !(it && it.blob);
    b.textContent = canShareFiles ? t('share') : t('copy');
  }

  /* Some GPUs accept a texture and then hand back an empty frame. When that happens
     the output size is remembered here and the next attempt starts smaller. */
  var GL_MAX_PX = Infinity;
  function pixelBudget() { return Math.min(MAX_MP * 1e6, GL_MAX_PX); }
  var K4 = 3840;
  function wantScale(it) {
    var d = dimsOf(it);
    if (S.target === '4k') {
      var long = Math.max(d.w, d.h);
      return long >= K4 ? 1 : K4 / long;
    }
    return S.scale;
  }
  function planOut(it, fallback) {
    var maxDim = HAS_GL ? Math.min(GL.maxTex(), GL.maxView()) : 8192;
    var d = dimsOf(it);
    var mp = (it.w * it.h) / 1e6;
    var fb = fallback || 1;
    var want = wantScale(it) * fb;
    var byArea = mp > 0 ? Math.sqrt(pixelBudget() / (mp * 1e6)) : 4;
    var byDim = Math.min(maxDim / d.w, maxDim / d.h);
    var lim = Math.max(1, Math.min(byArea, byDim));
    var eff = Math.min(want, lim);
    var capped = eff < want - 1e-6;
    if (capped) eff = Math.max(1, Math.floor(eff * 20) / 20);
    var w = Math.round(d.w * eff), h = Math.round(d.h * eff);
    if (S.target === '4k' && !capped && eff > 1 && fb === 1) {
      if (d.w >= d.h) { w = K4; h = Math.round(d.h * K4 / d.w); }
      else { h = K4; w = Math.round(d.w * K4 / d.h); }
      eff = w / d.w;
    }
    return { scale: eff, capped: capped || fb < 1, want: want, w: w, h: h,
             k4: S.target === '4k', already: S.target === '4k' && want <= 1 };
  }
  function scaleSel() { return S.target === '4k' ? '4k' : String(S.scale); }
  /* A quarter turn swaps the sides, so every size in the app asks for the real ones. */
  function dimsOf(it) { return (it.rot % 180) ? { w: it.h, h: it.w } : { w: it.w, h: it.h }; }
  function rotateSrc(bmp, w, h, rot) {
    var sw = (rot % 180) ? h : w, sh = (rot % 180) ? w : h;
    var c = document.createElement('canvas');
    c.width = sw; c.height = sh;
    var x = c.getContext('2d');
    x.translate(sw / 2, sh / 2);
    x.rotate(rot * Math.PI / 180);
    x.drawImage(bmp, -w / 2, -h / 2, w, h);
    return c;
  }
  function fmtFactor(f) { return String(Math.round(f * 100) / 100); }
  /* Keep a number and its unit one left-to-right run inside an Arabic sentence,
     otherwise "3840x2566" comes out reversed. */
  function ltr(x) { return '\u2066' + x + '\u2069'; }

  /* A phone photo holds tens of megabytes as a bitmap. Only the photo on screen
     keeps one; the others are decoded again from their file when needed. */
  function releaseBmp(it) {
    if (!it || !it.bmp) return;
    try { if (it.bmp.close) it.bmp.close(); } catch (e) {}
    it.bmp = null;
  }
  function keepOnly(i) {
    items.forEach(function (o, k) { if (k !== i) releaseBmp(o); });
  }
  function ensureBmp(it) {
    if (it.bmp) return Promise.resolve(it.bmp);
    return loadBitmap(it.file).then(function (bmp) { it.bmp = bmp; return bmp; });
  }
  /* Some images that the <img> tag decodes fine are refused by createImageBitmap
     (a 1×1 PNG is the common one), so the last resort is a real <img> decode. */
  function decodeViaImg(blob) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(blob), img = new Image();
      img.onload = function () { URL.revokeObjectURL(u); res(img); };
      img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('decode')); };
      img.src = u;
    });
  }
  function loadBitmap(blob) {
    if (window.createImageBitmap) {
      return createImageBitmap(blob, { imageOrientation: 'from-image' })
        .catch(function () { return createImageBitmap(blob); })
        .catch(function () { return decodeViaImg(blob); });
    }
    return decodeViaImg(blob);
  }

  function addBlobs(blobs) {
    if (!blobs.length) return Promise.resolve();
    var chain = Promise.resolve();
    blobs.forEach(function (b) {
      chain = chain.then(function () {
        if (b && b.size > 45 * 1024 * 1024) { toast(t('tBig')); return Promise.resolve(); }
        return loadBitmap(b).then(function (bmp) {
          var w = bmp.width || bmp.naturalWidth, h = bmp.height || bmp.naturalHeight;
          if (!w || !h) throw new Error('empty');
          if (w * h > 100e6) throw new Error('huge');
          var th = document.createElement('canvas');
          th.width = 48; th.height = 48; th.className = 'th';
          var side = Math.min(w, h);
          th.getContext('2d').drawImage(bmp, (w - side) / 2, (h - side) / 2, side, side, 0, 0, 48, 48);
          /* remember whether the photo has transparency: a JPEG export has to be
             flattened onto white instead of the black a browser uses by default */
          var av = document.createElement('canvas'); av.width = 64; av.height = 64;
          var avx = av.getContext('2d'); avx.drawImage(bmp, 0, 0, 64, 64);
          var ad = avx.getImageData(0, 0, 64, 64).data, hasA = false;
          for (var k = 3; k < ad.length; k += 4) { if (ad[k] < 250) { hasA = true; break; } }
          return blobLuma(b).then(function (lum) {
          items.push({ id: 'i' + Date.now() + Math.random().toString(36).slice(2, 6),
                       bmp: bmp, file: b, thumb: th, hasAlpha: hasA, w: w, h: h,
                       name: b.name || 'photo.jpg', type: b.type || 'image/jpeg', rot: 0, luma: lum,
                       size: b.size || 0, status: 'pending', blob: null, outW: 0, outH: 0 });
          });
        }).catch(function (err) {
          var nm = (b && b.name || '').toLowerCase();
          var heic = /\.(heic|heif)$/.test(nm) || /hei[cf]/.test((b && b.type) || '');
          toast(heic ? t('tHeic') : (err && err.message === 'huge') ? t('tBig') : t('tFailed'));
        });
      });
    });
    return chain.then(function () {
      if (items.length) { cur = items.length - 1; }
      $('#editCard').hidden = items.length === 0;
      $('#batchCard').hidden = items.length < 1;
      selectItem(cur);
      var first = items[cur];
      if (first && !first.blob && first.status !== 'working') {
        processItem(first).then(function () {
          var card = $('#editCard');
          if (card && card.getBoundingClientRect().top > window.innerHeight * 0.6) {
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
      return Promise.resolve();
    });
  }

  /* Draw both previews at the size they are shown, with a high-quality shrink.
     A 4K canvas squeezed into a phone-width box by the browser alone loses the
     fine detail, which made a correct result look softer than its own source. */
  function paintPreview() {
    var it = items[cur]; if (!it) return;
    var stage = $('#stage');
    var dispW = parseFloat(stage.style.width) || 320;
    var dispH = parseFloat(stage.style.height) || 240;
    var dpr = Math.min(3, window.devicePixelRatio || 1);
    var a = $('#cvAfter');
    var aw = Math.min(Math.max(1, Math.round(dispW * dpr)), Math.max(1, it.outW));
    var ah = Math.min(Math.max(1, Math.round(dispH * dpr)), Math.max(1, it.outH));
    if (a.width !== aw || a.height !== ah) { a.width = aw; a.height = ah; }
    var ax = a.getContext('2d');
    ax.clearRect(0, 0, aw, ah);
    ax.imageSmoothingEnabled = true; ax.imageSmoothingQuality = 'high';
    var afterSrc = (aw < it.outW && it.previewBmp) ? it.previewBmp : it.outCanvas;
    if (afterSrc) ax.drawImage(afterSrc, 0, 0, aw, ah);
    var b = $('#cvBefore');
    var bd = dimsOf(it);
    var bw = Math.min(aw, Math.max(1, bd.w));
    var bh = Math.min(ah, Math.max(1, bd.h));
    if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; }
    var bx = b.getContext('2d');
    bx.clearRect(0, 0, bw, bh);
    bx.imageSmoothingEnabled = true; bx.imageSmoothingQuality = 'high';
    if (it.bmp) {
      if (it.rot) {
        bx.save();
        bx.translate(bw / 2, bh / 2);
        bx.rotate(it.rot * Math.PI / 180);
        var pw = (it.rot % 180) ? bh : bw, ph = (it.rot % 180) ? bw : bh;
        bx.drawImage(it.bmp, -pw / 2, -ph / 2, pw, ph);
        bx.restore();
      } else bx.drawImage(it.bmp, 0, 0, bw, bh);
    }
  }
  function dropOutCanvas(it) {
    if (it && it.outCanvas) { it.outCanvas.width = 1; it.outCanvas.height = 1; it.outCanvas = null; }
    if (it && it.previewBmp) { try { if (it.previewBmp.close) it.previewBmp.close(); } catch (e) {} it.previewBmp = null; }
  }
  /* A 48 MP canvas cannot be drawn down to a phone-sized preview on every browser, and it
     costs a lot of memory to try. Above 4096 px the preview is made from a reduced copy. */
  function ensurePreview(it) {
    if (!it || !it.blob) return Promise.resolve(null);
    var long = Math.max(it.outW, it.outH);
    if (long <= 4096 || !window.createImageBitmap) return Promise.resolve(null);
    function attempt(px) {
      var k = px / long;
      return createImageBitmap(it.blob, { resizeWidth: Math.max(1, Math.round(it.outW * k)),
                                          resizeHeight: Math.max(1, Math.round(it.outH * k)),
                                          resizeQuality: 'high' })
        .then(function (bm) {
          /* a bitmap that decodes to nothing is not a preview: try smaller, then give up */
          if (sampleSum(bm, 8, 8) > 0) return bm;
          if (bm.close) { try { bm.close(); } catch (e) {} }
          return px > 1600 ? attempt(1600) : null;
        });
    }
    return attempt(2560)
      .then(function (bm) {
        if (it.previewBmp && it.previewBmp.close) { try { it.previewBmp.close(); } catch (e) {} }
        it.previewBmp = bm || null;
        return it.previewBmp;
      }).catch(function () { it.previewBmp = null; return null; });
  }
  function ensureOutCanvas(it) {
    if (it.outCanvas || !it.blob) return Promise.resolve(it.outCanvas);
    return createImageBitmap(it.blob).then(function (bm) {
      var c = document.createElement('canvas');
      c.width = it.outW; c.height = it.outH;
      c.getContext('2d').drawImage(bm, 0, 0, it.outW, it.outH);
      it.outCanvas = c;
      return c;
    }).catch(function () { return null; });
  }
  function selectItem(i) {
    if (i < 0 || i >= items.length) return;
    cur = i;
    var it = items[i];
    items.forEach(function (o, k) { if (k !== i) dropOutCanvas(o); });
    keepOnly(i);
    if (!it.blob) {
      var dd = dimsOf(it);
      it.outW = Math.max(1, Math.round(dd.w * (S.target === '4k' ? wantScale(it) : S.scale)));
      it.outH = Math.max(1, Math.round(dd.h * (S.target === '4k' ? wantScale(it) : S.scale)));
      dropOutCanvas(it);
    }
    layoutStage(); updateMeta(); renderBatch(); updateOutInfo();
    $('#btnDownload').disabled = !it.blob;
    $('#editCard').hidden = false;
    var big = it.outW * it.outH > 16e6;
    Promise.all([ensureBmp(it), big ? null : ensureOutCanvas(it), ensurePreview(it)]).then(function () { paintPreview(); }).catch(function () {});
  }

  function fitWidth() {
    var it = items[cur]; if (!it) return { w: 320, box: 320 };
    var outW = it.outW || Math.round(it.w * S.scale), outH = it.outH || Math.round(it.h * S.scale);
    /* the card's own inner width, so constraining the frame cannot feed back into it;
       then the compare frame's padding, so a fitted photo is never cropped by its border */
    var cardEl = $('#editCard');
    var boxW = Math.max(240, (cardEl ? cardEl.clientWidth : 0) - 32) || 320;
    var frame = $('#stage') && $('#stage').closest('.cmp');
    if (frame) {
      var fs = getComputedStyle(frame);
      var inner = frame.clientWidth - (parseFloat(fs.paddingLeft) || 0) - (parseFloat(fs.paddingRight) || 0);
      if (inner > 120) boxW = Math.min(boxW, Math.round(inner));
    }
    var w = boxW;
    var maxH = Math.max(220, Math.round(window.innerHeight * 0.52));
    if (w * outH / outW > maxH) w = Math.round(maxH * outW / outH);
    return { w: Math.max(120, w), box: boxW };
  }
  function maxZoom() {
    var it = items[cur]; if (!it) return 1;
    var outW = it.outW || Math.round(it.w * S.scale);
    return Math.max(1, outW / fitWidth().w);
  }
  function zoomFactor() {
    if (S.zoom === 'fit') return 1;
    if (S.zoom === 'actual') return maxZoom();
    return clamp(S.zk || 1, 1, maxZoom());
  }
  /* One layout for every zoom level: fit, real pixels and every pinch in between.
     keepScroll leaves the scroll position to the caller, which is what a pinch needs. */
  function layoutStage(keepScroll) {
    var it = items[cur]; if (!it) return;
    if (S.zoom !== 'fit' && it.blob && !it.outCanvas) {
      ensureOutCanvas(it).then(function () { if (items[cur] === it) paintPreview(); }).catch(function () {});
    }
    var stage = $('#stage'), wrapEl = stage.parentElement;
    var outW = it.outW || Math.round(it.w * S.scale), outH = it.outH || Math.round(it.h * S.scale);
    var f = fitWidth();
    var k = zoomFactor();
    S.zk = k;
    var dispW = Math.round(f.w * k);
    var zoomed = k > 1.0001;
    if (zoomed) {
      wrapEl.style.overflow = 'auto';
      wrapEl.style.maxHeight = Math.round(window.innerHeight * 0.62) + 'px';
    } else {
      wrapEl.style.overflow = 'hidden';
      wrapEl.style.maxHeight = 'none';
    }
    stage.style.width = dispW + 'px';
    stage.style.height = Math.round(dispW * outH / outW) + 'px';
    stage.style.marginLeft = 'auto'; stage.style.marginRight = 'auto';
    stage.style.touchAction = zoomed ? 'none' : 'pan-y';
    /* a portrait photo gets a card as narrow as itself, so it does not float in white */
    if (!zoomed && dispW < f.box - 1) {
      wrapEl.style.maxWidth = dispW + 'px';
      wrapEl.style.marginLeft = 'auto'; wrapEl.style.marginRight = 'auto';
    } else {
      wrapEl.style.maxWidth = '';
      wrapEl.style.marginLeft = ''; wrapEl.style.marginRight = '';
    }
    if (zoomed && !keepScroll) {
      var cx = Math.max(0, (wrapEl.scrollWidth - wrapEl.clientWidth) / 2);
      wrapEl.scrollLeft = cx;
      wrapEl.scrollTop = Math.max(0, (wrapEl.scrollHeight - wrapEl.clientHeight) / 2);
    }
    /* a pinch resizes on every move; the pixels are repainted once, when the fingers lift */
    if (!keepScroll) paintPreview();
  }
  function setZoom(mode) {
    S.zoom = mode; S.zk = mode === 'fit' ? 1 : (mode === 'actual' ? maxZoom() : S.zk);
    $('#zoomFit').setAttribute('aria-pressed', String(mode === 'fit'));
    $('#zoom100').setAttribute('aria-pressed', String(mode === 'actual'));
    layoutStage();
  }
  /* Pinch and two-finger drag on the preview. One finger stays the before/after slider,
     so the comparison keeps working exactly as it did. */
  var ptrs = new Map(), pinch0 = null, pinchMoved = false, tapT = 0, tapX = 0, tapY = 0;
  function bindZoomGestures() {
    var stage = $('#stage'), wrapEl = stage.parentElement;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('button')) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 2) {
        var p = Array.from(ptrs.values());
        pinch0 = { d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1, k: zoomFactor() };
        $('#cmpRange').style.pointerEvents = 'none';
        stage.style.touchAction = 'none';
      } else if (ptrs.size === 1) {
        var now = Date.now();
        if (now - tapT < 320 && Math.abs(e.clientX - tapX) < 30 && Math.abs(e.clientY - tapY) < 30) {
          var k = zoomFactor();
          var it = items[cur];
          if (it) {
            S.zoom = k > 1.001 ? 'fit' : 'pinch';
            S.zk = k > 1.001 ? 1 : Math.min(2.5, maxZoom());
            $('#zoomFit').setAttribute('aria-pressed', String(k <= 1.001));
            $('#zoom100').setAttribute('aria-pressed', 'false');
            layoutStage();
          }
          tapT = 0;
        } else { tapT = now; tapX = e.clientX; tapY = e.clientY; }
      }
    }, { passive: true });
    stage.addEventListener('pointermove', function (e) {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size < 2 || !pinch0) return;
      var p = Array.from(ptrs.values());
      var d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
      var mx = (p[0].x + p[1].x) / 2, my = (p[0].y + p[1].y) / 2;
      var k = clamp(pinch0.k * (d / pinch0.d), 1, maxZoom());
      var wr = wrapEl.getBoundingClientRect();
      var oldW = Math.max(1, wrapEl.scrollWidth), oldH = Math.max(1, wrapEl.scrollHeight);
      var fx = (mx - wr.left + wrapEl.scrollLeft) / oldW;
      var fy = (my - wr.top + wrapEl.scrollTop) / oldH;
      S.zoom = k > 1.0001 ? 'pinch' : 'fit';
      S.zk = k; pinchMoved = true;
      $('#zoomFit').setAttribute('aria-pressed', String(k <= 1.0001));
      $('#zoom100').setAttribute('aria-pressed', 'false');
      layoutStage(true);
      /* keep the point between the fingers under the fingers */
      wrapEl.scrollLeft = fx * Math.max(1, wrapEl.scrollWidth) - (mx - wr.left);
      wrapEl.scrollTop = fy * Math.max(1, wrapEl.scrollHeight) - (my - wr.top);
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    function up(e) {
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) {
        pinch0 = null;
        if (pinchMoved) { pinchMoved = false; paintPreview(); }
        var cr = $('#cmpRange');
        if (cr) cr.style.pointerEvents = '';
        stage.style.touchAction = zoomFactor() > 1.0001 ? 'none' : 'pan-y';
      }
    }
    stage.addEventListener('pointerup', up, { passive: true });
    stage.addEventListener('pointercancel', up, { passive: true });
    stage.addEventListener('lostpointercapture', up, { passive: true });
    /* keyboard: + - 0 on the preview, arrows keep scrolling it */
    stage.addEventListener('keydown', function (e) {
      var kk = e.key;
      if (kk === '+' || kk === '=' || kk === '-' || kk === '_' || kk === '0') {
        var it = items[cur]; if (!it) return;
        var k = zoomFactor();
        if (kk === '0') { setZoom('fit'); }
        else {
          var step = kk === '+' || kk === '=' ? 1.25 : 0.8;
          S.zoom = 'pinch'; S.zk = clamp(k * step, 1, maxZoom());
          $('#zoomFit').setAttribute('aria-pressed', String(S.zk <= 1.0001));
          $('#zoom100').setAttribute('aria-pressed', 'false');
          layoutStage();
        }
        e.preventDefault();
      }
    });
  }

  function updateMeta() {
    var it = items[cur]; var m = $('#meta'); if (!it || !m) return;
    m.textContent = '';
    function add(k, v) {
      var b = el('b', null, v); b.setAttribute('dir', 'ltr');
      var pair = el('span');
      pair.appendChild(el('span', null, t(k) + ': '));
      pair.appendChild(b);
      m.appendChild(pair);
    }
    var md = dimsOf(it);
    add('metaIn', num(md.w) + '×' + num(md.h) + ' · ' + (md.w * md.h / 1e6).toFixed(1) + ' MP');
    var pl = it.outW ? { w: it.outW, h: it.outH } : planOut(it);
    add('metaOut', num(pl.w) + '×' + num(pl.h) + ' · ' + (pl.w * pl.h / 1e6).toFixed(1) + ' MP');
    if (it.blob) add('metaFile', fmtBytes(it.blob.size));
    if (it.time) add('metaTime', (it.time / 1000).toFixed(it.time < 10000 ? 1 : 0) + ' s');
  }

  /* ---------------- processing ---------------- */
  var FALLBACKS = [1, 0.85, 0.72, 0.6];   /* if the device cannot hold the wanted size */
  var jobChain = Promise.resolve();
  function processItem(it) {
    var p = jobChain.then(function () { return runItem(it); });
    jobChain = p.then(function () {}, function () {});
    return p;
  }
  /* Nothing to apply: an already-4K photo keeps its own file, byte for byte,
     instead of a slow re-encode that would only lose quality. */
  function nothingToApply(it) {
    if (!/^image\/(jpeg|png|webp)$/.test(it.type || '')) return false;
    if (S.fmt !== 'auto' && S.fmt !== it.type) return false;
    return S.sharpen === 0 && S.denoise === 0 && !(S.faceOn && S.faceAmt > 0) &&
           S.bright === 0 && S.contrast === 0 && S.mode !== 'creative';
  }
  function runItem(it) {
    return new Promise(function (res) {
      var p0 = planOut(it, 1);
      if (p0.already && nothingToApply(it) && !it.rot) {
        it.status = 'done'; it.blob = it.file; it.outW = it.w; it.outH = it.h;
        it.effScale = 1; it.capped = false; it.k4 = true; it.already = true; it.time = 0;
        if (items[cur] === it) {
          dropOutCanvas(it);
          Promise.all([ensureBmp(it), ensureOutCanvas(it), ensurePreview(it)]).then(function () { paintPreview(); }).catch(function () {});
        }
        renderBatch(); updateMeta(); updateOutInfo();
        $('#btnDownload').disabled = !(items[cur] && items[cur].blob);
        res(); return;
      }
      var step = 0, plan = planOut(it, 1);
      function retry() {
        step++;
        if (step >= FALLBACKS.length) {
          it.status = 'failed'; it.blob = null;
          renderBatch(); updateOutInfo(); toast(t(it.failEmpty ? 'tEmpty' : 'tFailSave')); res(); return;
        }
        go();
      }
      function go() {
        plan = planOut(it, FALLBACKS[step]);
        it.status = 'working'; it.effScale = plan.scale; it.capped = plan.capped;
        it.k4 = plan.k4; it.already = plan.already;
        renderBatch(); updateOutInfo();
        setTimeout(function () {
          ensureBmp(it).then(function (bmp0) {
          var bmp = bmp0, sw = it.w, sh = it.h;
          if (it.rot) {
            try { bmp = rotateSrc(bmp0, it.w, it.h, it.rot); sw = bmp.width; sh = bmp.height; } catch (e0) { bmp = bmp0; }
          }
          var t0 = performance.now();
          var glOk = false;
          if (HAS_GL) { try { glOk = GL.beginRun(bmp, sw, sh, plan.w, plan.h); } catch (e) { glOk = false; } }
          if (glOk) {
            var by = 0, bandH = Math.max(1, Math.min(plan.h, Math.floor(3.2e6 / plan.w)));
            var bandLoop = function () {
              if (by < plan.h) {
                var bh = Math.min(bandH, plan.h - by);
                try { GL.runBand(by, bh); } catch (e) { finish(null); return; }
                by += bh;
                if (items[cur] === it) {
                  $('#outInfo').textContent = t('outProgress', { pct: String(Math.round(100 * by / plan.h)) });
                }
                setTimeout(bandLoop, 0);
                return;
              }
              finish(GL.endRun());
            };
            setTimeout(bandLoop, 0);
          } else {
            finish(null);
          }
          function finish(canvas) {
            if (canvas === false) { retry(); return; }
            if (canvas && HAS_GL && GL.lastAvg() < 1 && it.luma > 5) {
              it.refused = true;
              GL_MAX_PX = Math.min(GL_MAX_PX, 0.55 * plan.w * plan.h);
              retry(); return;
            }
            if (!canvas) { try { canvas = upscale2D(bmp, sw, sh, plan.w, plan.h); } catch (e2) { canvas = null; } }
            if (!canvas) { retry(); return; }
          it.outW = plan.w; it.outH = plan.h;
          var outMime = mimeFor(it), enc = canvas;
          if (outMime === 'image/jpeg' && it.hasAlpha) {
            enc = document.createElement('canvas');
            enc.width = canvas.width; enc.height = canvas.height;
            var ec = enc.getContext('2d');
            ec.fillStyle = '#fff'; ec.fillRect(0, 0, enc.width, enc.height);
            ec.drawImage(canvas, 0, 0);
          }
          toBlob(enc, outMime, S.quality / 100).then(function (blob) {
            if (!blob) { retry(); return; }
            return blobLuma(blob).then(function (outLuma) {
              var bpp = blob.size * 8 / Math.max(1, plan.w * plan.h);
              var empty = (it.luma > 5 && outLuma >= 0 && outLuma < 2) ||
                          (it.luma > 5 && outLuma < 0 && bpp < 0.15 && blob.size < it.size * 0.3);
              if (empty) {
                it.failEmpty = true; it.refused = true;
                GL_MAX_PX = Math.min(GL_MAX_PX, 0.55 * plan.w * plan.h);
                retry();
                return null;
              }
              return blob;
            });
          }).then(function (blob) {
            if (!blob) return;
            it.blob = blob; it.time = performance.now() - t0; it.status = 'done';
            if (items[cur] === it) {
              it.outCanvas = canvas;
              layoutStage();
              ensurePreview(it).then(function () { if (items[cur] === it) paintPreview(); });
            } else { it.outCanvas = null; }
            if (items[cur] !== it) releaseBmp(it);
            renderBatch(); updateMeta(); updateOutInfo();
            $('#btnDownload').disabled = !(items[cur] && items[cur].blob);
            res();
          });
          }
          }).catch(function () { retry(); });
        }, 30);
      }
      go();
    });
  }

  function processAll() {
    if (busy || !items.length) return;
    busy = true;
    var btn = $('#btnAll'); btn.disabled = true;
    var i = 0;
    function next() {
      if (i >= items.length) { busy = false; btn.disabled = false; toast(t('tDone')); return; }
      var it = items[i++];
      processItem(it).then(function () { setTimeout(next, 10); });
    }
    next();
  }

  function updateOutInfo() {
    var it = items[cur], e = $('#outInfo'); if (!it || !e) return;
    var p = it.blob
      ? { w: it.outW, h: it.outH, scale: it.effScale || S.scale, capped: it.capped, k4: it.k4, already: it.already }
      : planOut(it);
    var kept = p.already && it.blob && nothingToApply(it);
    var txt = kept
      ? t('outKept', { dims: ltr(num(p.w) + '×' + num(p.h)), size: ltr(fmtBytes(it.blob.size)) })
      : it.blob
        ? t('outReady', { dims: ltr(num(p.w) + '×' + num(p.h)), size: ltr(fmtBytes(it.blob.size)) })
        : ltr(num(p.w) + '×' + num(p.h)) + ' · ' + ltr((p.w * p.h / 1e6).toFixed(1) + ' MP');
    if (kept) { e.textContent = txt; syncShare(); return; }
    if (!p.already) txt += ' · ' + ltr('×' + fmtFactor(p.scale));
    if (p.capped) {
      txt += ' — ' + (it.refused
        ? t('outRefused', { scale: ltr(fmtFactor(p.scale)) })
        : t('outCap', { scale: ltr(fmtFactor(p.scale)), max: String(Math.round(pixelBudget() / 1e6)) }));
    }
    else if (p.already) txt = txt.replace(/\.$/, '') + '. ' + t('tAlready4k');
    else if (p.scale > 4.2) txt += ' — ' + t('hintBig', { f: ltr(fmtFactor(p.scale)) });
    e.textContent = txt;
    syncShare();
  }

  /* ---------------- downloads ---------------- */
  function download(blob, name) {
    var u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 2000);
  }
  var CRCT = (function () {
    var tb = new Uint32Array(256);
    for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); tb[n] = c >>> 0; }
    return tb;
  })();
  function crc32(u8) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) c = CRCT[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function zipStore(entries) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    entries.forEach(function (e) {
      var nb = enc.encode(e.name), crc = crc32(e.data), sz = e.data.length;
      var lh = new Uint8Array(30 + nb.length), dv = new DataView(lh.buffer);
      dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true);
      dv.setUint32(14, crc, true); dv.setUint32(18, sz, true); dv.setUint32(22, sz, true);
      dv.setUint16(26, nb.length, true);
      lh.set(nb, 30);
      parts.push(lh, e.data);
      var cd = new Uint8Array(46 + nb.length), cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, sz, true); cv.setUint32(24, sz, true);
      cv.setUint16(28, nb.length, true); cv.setUint32(42, offset, true);
      cd.set(nb, 46);
      central.push(cd);
      offset += lh.length + sz;
    });
    var csz = central.reduce(function (a, b) { return a + b.length; }, 0);
    var eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true); ev.setUint16(10, entries.length, true);
    ev.setUint32(12, csz, true); ev.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [eocd]), { type: 'application/zip' });
  }
  function downloadAll() {
    var done = items.filter(function (i) { return i.blob; });
    if (!done.length) { toast(t('tNoItems')); return; }
    var seen = {}, ents = [], chain = Promise.resolve();
    done.forEach(function (it) {
      var mime = it.blob.type || 'image/png';
      var ext = extFor(mime), nm = outName(it);
      if (seen[nm]) {
        var stem = nm.slice(0, -(ext.length + 1)), k = seen[nm] + 1;
        while (seen[stem + '-' + k + '.' + ext]) k++;
        seen[nm]++; nm = stem + '-' + k + '.' + ext;
      }
      seen[nm] = seen[nm] || 1;
      chain = chain.then(function () {
        return it.blob.arrayBuffer().then(function (ab) { ents.push({ name: nm, data: new Uint8Array(ab) }); });
      });
    });
    chain.then(function () {
      download(zipStore(ents), 'waddih-' + ents.length + '.zip');
      toast(t('tZip', { n: String(ents.length) }));
    });
  }

  /* ---------------- batch list ---------------- */
  function renderBatch() {
    var list = $('#batchList'); if (!list) return;
    list.textContent = '';
    items.forEach(function (it, i) {
      var li = el('li'); if (i === cur) li.className = 'cur';
      li.appendChild(it.thumb);
      var mid = el('div');
      mid.appendChild(el('div', 'nm', it.name));
      var st = el('div', 'st ' + (it.status === 'done' ? 'done' : it.status === 'failed' ? 'fail' : ''));
      st.textContent = it.status === 'done'
        ? t('stDone') + ' · ' + ltr(num(it.outW) + '×' + num(it.outH)) + ' · ' + ltr(fmtBytes(it.blob ? it.blob.size : 0))
        : it.status === 'working' ? t('stWorking') : t('stPending');
      mid.appendChild(st);
      li.appendChild(mid);
      var mini = el('div', 'mini');
      var bOpen = el('button', null, t('open'));
      bOpen.onclick = function () { selectItem(i); window.scrollTo({ top: $('#editCard').offsetTop - 60, behavior: 'smooth' }); };
      mini.appendChild(bOpen);
      if (it.blob) {
        var bDl = el('button', null, '↓');
        bDl.onclick = function () {
          var mime = it.blob.type || 'image/png';
          download(it.blob, outName(it));
        };
        mini.appendChild(bDl);
      }
      li.appendChild(mini);
      list.appendChild(li);
    });
  }

  /* ---------------- i18n + UI ---------------- */
  function updateModeHint() {
    var e = $('#modeHint'); if (e) e.textContent = S.mode === 'creative' ? t('modeHintCreative') : t('modeHintFaithful');
  }
  function buildLimits() {
    var ul = $('#limitsList'); if (!ul) return;
    ul.textContent = '';
    for (var i = 1; i <= 6; i++) ul.appendChild(el('li', null, t('l' + i, { max: String(MAX_MP) })));
  }
  function pressed(sel, val) {
    $$(sel + ' button').forEach(function (b) { b.setAttribute('aria-pressed', String(String(b.dataset.v) === String(val))); });
  }
  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach(function (e) { e.textContent = t(e.dataset.t); });
    document.title = t('titleTag');
    setMeta('name', 'description', t('metaDesc'));
    setMeta('property', 'og:title', t('titleTag'));
    setMeta('property', 'og:description', t('metaDesc'));
    setMeta('name', 'twitter:title', t('titleTag'));
    setMeta('name', 'twitter:description', t('metaDesc'));
    var ml = $('#manifestLink');
    if (ml) ml.setAttribute('href', LANG === 'fr' ? 'manifest-fr.webmanifest' : 'manifest.webmanifest');
    document.documentElement.classList.remove('i18n-wait');
    $$('[data-t-aria]').forEach(function (e) { e.setAttribute('aria-label', t(e.dataset.tAria)); });
    $$('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === LANG)); });
    pressed('#segMode', S.mode); pressed('#segScale', scaleSel());
    updateModeHint(); buildLimits(); updateMeta(); updateOutInfo(); renderBatch(); syncShare();
  }
  function setMeta(attr, key, val) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (el) el.setAttribute('content', val);
  }
  function fmtPct(v) { return Math.round(v) + '%'; }
  function syncClarity() {
    var b = $('#btnClarity'); if (!b) return;
    b.setAttribute('aria-pressed', String(S.sharpen === 30 && S.denoise === 0 && !S.faceOn));
  }
  function syncOutputs() {
    syncClarity();
    $('#oDenoise').textContent = fmtPct(S.denoise);
    $('#oSharpen').textContent = fmtPct(S.sharpen);
    $('#oBright').textContent = (S.bright > 0 ? '+' : '') + Math.round(S.bright);
    $('#oContrast').textContent = (S.contrast > 0 ? '+' : '') + Math.round(S.contrast);
    $('#oQuality').textContent = fmtPct(S.quality);
    var fs = $('#sFace'); if (fs) fs.disabled = !S.faceOn;
  }

  var autoT = 0;
  function changed() {
    saveLS(); syncOutputs(); updateOutInfo();
    var it = items[cur];
    if (!it || !it.blob || busy) return;
    clearTimeout(autoT);
    var mp = (it.w * it.h) / 1e6;
    if (mp > 4) { $('#outInfo').textContent = t('outInfoStale'); return; }
    autoT = setTimeout(function () { if (!busy && items[cur]) processItem(items[cur]); }, 650);
  }

  function bind() {
    $('#btnPick').onclick = function () { $('#file').click(); };
    $('#file').onchange = function (e) {
      var fs = Array.prototype.slice.call(e.target.files || []);
      if (fs.length) addBlobs(fs);
      e.target.value = '';
    };
    var drop = $('#drop');
    ['dragenter', 'dragover'].forEach(function (n) {
      drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('drag'); });
    });
    ['dragleave', 'drop'].forEach(function (n) {
      drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.remove('drag'); });
    });
    drop.addEventListener('drop', function (e) {
      var fs = e.dataTransfer && e.dataTransfer.files;
      if (fs && fs.length) addBlobs(Array.prototype.slice.call(fs));
    });
    document.addEventListener('paste', function (e) {
      var it = e.clipboardData && e.clipboardData.items, out = [];
      if (!it) return;
      for (var i = 0; i < it.length; i++) if (it[i].type.indexOf('image/') === 0) { var f = it[i].getAsFile(); if (f) out.push(f); }
      if (out.length) { e.preventDefault(); addBlobs(out); }
    });
    function loadDemo() {
      if (window.DEMO) return Promise.resolve(window.DEMO);
      return new Promise(function (res, rej) {
        var sc = document.createElement('script');
        sc.src = 'demo.js';
        sc.onload = function () { window.DEMO ? res(window.DEMO) : rej(new Error('demo')); };
        sc.onerror = function () { rej(new Error('demo')); };
        document.head.appendChild(sc);
      });
    }
    /* the example photo is a second file: on a slow connection the button used to look dead
       for a second or more, so it says it is working and cannot be pressed twice */
    $('#btnDemo').onclick = function () {
      var btn = this;
      if (btn.disabled) return;
      var n0 = items.length;
      btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = '…';
      loadDemo()
        .then(function (d) { return fetch(d); })
        .then(function (r) { if (!r.ok) throw new Error('demo'); return r.blob(); })
        .then(function (b) { return addBlobs([new File([b], 'example-marrakech.jpg', { type: 'image/jpeg' })]); })
        .catch(function () { toast(t('tDemoFail')); })
        .then(function () {
          /* the photo is decoded after it is queued, so stay busy until it is really there */
          var t0 = Date.now();
          return new Promise(function (res) {
            (function tick() {
              if (items.length > n0 || Date.now() - t0 > 12000) return res();
              setTimeout(tick, 120);
            })();
          });
        })
        .then(function () {
          btn.disabled = false; btn.removeAttribute('aria-busy');
          btn.textContent = t(btn.dataset.t || 'demo');
        });
    };
    $('#segMode').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      S.mode = b.dataset.v; pressed('#segMode', S.mode); updateModeHint(); changed();
    };
    $('#segScale').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v === '4k') S.target = '4k';
      else { S.target = 'scale'; S.scale = Number(b.dataset.v); }
      items.forEach(function (i) { i.refused = false; });
      pressed('#segScale', scaleSel());
      items.forEach(function (i) { i.blob = null; i.outW = 0; i.outH = 0; i.status = 'pending'; });
      if (items[cur]) selectItem(cur);
      changed(); renderBatch();
    };
    function range(id, key, after) {
      var r = $(id);
      r.value = S[key];
      r.oninput = function () { S[key] = Number(r.value); if (after) after(); changed(); };
    }
    range('#sDenoise', 'denoise');
    range('#sSharpen', 'sharpen');
    range('#sFace', 'faceAmt');
    range('#sBright', 'bright');
    range('#sContrast', 'contrast');
    range('#sQuality', 'quality');
    $('#faceOn').checked = S.faceOn;
    $('#faceOn').onchange = function (e) { S.faceOn = e.target.checked; changed(); };
    $('#fmt').value = S.fmt;
    $('#fmt').onchange = function (e) { S.fmt = e.target.value; changed(); };
    $('#btnRotate').onclick = function () {
      var it = items[cur];
      if (!it) { toast(t('tNoItems')); return; }
      it.rot = ((it.rot || 0) + 90) % 360; it.refused = false;
      it.blob = null; it.outW = 0; it.outH = 0; it.status = 'pending'; it.time = 0;
      dropOutCanvas(it);
      selectItem(cur);
      changed();
      if (!busy && (it.w * it.h) / 1e6 <= 4) processItem(it);
    };
    $('#btnClarity').onclick = function () {
      S.sharpen = 30; S.denoise = 0; S.faceOn = false;
      $('#sSharpen').value = 30; $('#sDenoise').value = 0; $('#faceOn').checked = false;
      syncOutputs(); changed(); toast(t('clarityHint'));
    };
    $('#btnProcess').onclick = function () {
      if (busy) return;
      if (!items[cur]) { toast(t('tNoItems')); return; }
      var b = this; b.disabled = true; busy = true;
      processItem(items[cur]).then(function () { b.disabled = false; busy = false; });
    };
    $('#btnShare').onclick = function () {
      var it = items[cur];
      if (!it || !it.blob) { toast(t('tNoItems')); return; }
      shareResult(it);
    };
    $('#btnDownload').onclick = function () {
      var it = items[cur]; if (!it || !it.blob) return;
      download(it.blob, outName(it));
      toast(t('tSaved'));
    };
    $('#btnAll').onclick = processAll;
    $('#btnZip').onclick = downloadAll;
    $('#zoomFit').onclick = function () { setZoom('fit'); };
    $('#zoom100').onclick = function () { setZoom('actual'); };
    bindZoomGestures();
    var cr = $('#cmpRange');
    cr.style.direction = 'ltr';
    cr.oninput = function () {
      var v = Number(cr.value);
      $('#cvAfter').style.clipPath = 'inset(0 0 0 ' + v + '%)';
      $('#cmpLine').style.left = v + '%';
    };
    function setLang(l) {
      LANG = l;
      try { localStorage.setItem('waddih.lang', l); } catch (e) {}
      applyLang(); syncOutputs();
    }
    $$('.langs button').forEach(function (b) {
      b.onclick = function () { setLang(b.dataset.lang); };
    });
    $$('[data-lang-pick]').forEach(function (b) {
      b.onclick = function () {
        setLang(b.dataset.langPick);
        $('#langPick').hidden = true;
        var w = $('.wrap'); if (w) w.inert = false;
        NEEDPICK = false;
      };
    });
    window.addEventListener('resize', function () { layoutStage(); });
  }

  function init() {
    loadLS();
    HAS_GL = GL.maxTex() > 0;
    if (!HAS_GL) MAX_MP = 6;
    bind(); applyLang(); syncOutputs();
    $('#zoomFit').setAttribute('aria-pressed', 'true');
    $('#zoom100').setAttribute('aria-pressed', 'false');
    syncShare();
    if (NEEDPICK) {
      var lp = $('#langPick');
      if (lp) { lp.hidden = false; var wp = $('.wrap'); if (wp) wp.inert = true; }
    }
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    }
  }
  window.__GL = GL;
  window.__w = function () {
    var it = items[cur] || {};
    return { gl: HAS_GL, maxMp: MAX_MP, scale: S.scale, mode: S.mode, zoom: S.zoom, n: items.length, cur: cur,
             bmpCount: items.filter(function (o) { return !!o.bmp; }).length,
             w: it.w, h: it.h, outW: it.outW, outH: it.outH, status: it.status,
             bytes: it.blob ? it.blob.size : 0, ms: Math.round(it.time || 0), lang: LANG,
             clip: document.getElementById('cvAfter').style.clipPath };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
