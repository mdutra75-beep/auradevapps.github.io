/* Landing do Clipit Sports — textos PT/EN e efeitos. Sem dependências. */
(function () {
  'use strict';

  var I18N = {
    pt: {
      'nav.aff': 'Seja um afiliado',
      'hero.eyebrow': 'APP DE ESPORTE',
      'hero.l1': 'GRAVE O JOGO.', 'hero.l2': 'MARQUE O LANCE.', 'hero.l3': 'COMPARTILHE NA HORA.',
      'hero.sub': 'O Clipit Sports transforma a gravação do jogo em clipes prontos pra compartilhar — direto do seu celular, sem precisar editar nada.',
      'hero.note': 'Grátis para baixar',
      'demo.mark': 'MARCAR', 'demo.marked': 'Gol marcado', 'demo.pick': 'Escolha a etiqueta',
      'demo.chip1': '⚽ Gol', 'demo.chip2': '🔥 Grande jogada', 'demo.chip3': '✨ Drible', 'demo.new': '+ Nova etiqueta',
      'demo.clips': 'Seus clipes',
      'demo.f1': 'Lucas_Falcões x Tigres_07-12-2026_Gol',
      'demo.f2': 'Lucas_Falcões x Tigres_07-12-2026_Drible',
      'demo.f3': 'Lucas_Falcões x Tigres_07-12-2026_Grande jogada',
      'demo.f4': 'Lucas_Falcões x Tigres_07-12-2026_Gol 2',
      'f1.label': 'COMO FUNCIONA',
      'f1.h2': 'Marque o lance sem tirar o olho do jogo',
      'f1.p': 'Toque em Marcar assim que o lance acontecer — depois escolha a etiqueta (Gol, Drible, Grande jogada, o que você quiser) e o Clipit guarda o trecho certinho, sem pausar a gravação e sem precisar procurar depois.',
      'f1.li1': 'Marcação em tempo real, com 1 toque',
      'f1.li2': 'Etiqueta é escolhida depois de marcar — totalmente personalizável',
      'f1.li3': 'Funciona em qualquer esporte',
      'f2.label': 'DEPOIS DO JOGO',
      'f2.h2': 'Do apito final ao clipe pronto em menos de um minuto',
      'f2.p': 'Acabou o jogo, o Clipit já separou cada lance marcado e gera um clipe pra cada um — prontos pra mandar no grupo, postar no Instagram ou mandar pro técnico.',
      'n.h3': 'Cada clipe já sai com o nome certo',
      'n.p': 'Nada de arquivos chamados “VID_0042”. O Clipit renomeia cada clipe sozinho, com o nome do atleta, os times do jogo, a data e a etiqueta que você usou. Você sabe o que é antes mesmo de abrir.',
      'n.athlete': 'atleta', 'n.teams': 'Falcões x Tigres', 'n.game': 'times', 'n.date': '07-12-2026', 'n.dateL': 'data', 'n.tag': 'Gol', 'n.tagL': 'etiqueta',
      'f2.li1': 'Corte automático, sem precisar editar',
      'f2.li2': 'Compartilhamento direto pro WhatsApp, Instagram, TikTok ou qualquer outra rede social',
      'f2.li3': 'Todos os clipes ficam salvos no app',
      'c.label': 'DO SEU JEITO',
      'c.h2': 'Você decide o tamanho de cada lance',
      'c.p': 'Informe o nome do atleta uma vez e escolha quantos segundos entram no clipe antes e depois da marcação. O Clipit faz o corte exatamente assim.',
      'c.before': 'segundos antes', 'c.mark': 'sua marcação', 'c.after': 'segundos depois',
      'f3.label': 'SEUS DADOS',
      'f3.h2': 'O vídeo é seu. Fica só no seu aparelho.',
      'f3.p': 'O Clipit não sobe seus vídeos pra nenhuma nuvem ou galeria pública. Tudo é processado e guardado direto no seu celular — só você decide com quem compartilhar.',
      'f4.label': 'QUALQUER ESPORTE',
      'f4.h2': 'Futebol, vôlei, basquete — as etiquetas são suas',
      'f4.p': 'Não importa o esporte: você cria as etiquetas do seu jeito e o Clipit se adapta.',
      'f4.sportsMore': 'E qualquer outro esporte que você quiser',
      'f4.langsLabel': 'Disponível em 7 idiomas',
      'cta.h2': 'Comece a gravar<br>seus <span class="grad-text">melhores lances</span>',
      'footer.privacy': 'Política de Privacidade',
      'footer.legal': 'Apple e App Store são marcas da Apple Inc. Google Play e o logotipo do Google Play são marcas da Google LLC.'
    },
    en: {
      'nav.aff': 'Become an affiliate',
      'hero.eyebrow': 'SPORTS APP',
      'hero.l1': 'RECORD THE GAME.', 'hero.l2': 'MARK THE PLAY.', 'hero.l3': 'SHARE IT INSTANTLY.',
      'hero.sub': 'Clipit Sports turns your game recording into clips ready to share — straight from your phone, no editing needed.',
      'hero.note': 'Free to download',
      'demo.mark': 'MARK', 'demo.marked': 'Goal marked', 'demo.pick': 'Pick the label',
      'demo.chip1': '⚽ Goal', 'demo.chip2': '🔥 Great play', 'demo.chip3': '✨ Dribble', 'demo.new': '+ New label',
      'demo.clips': 'Your clips',
      'demo.f1': 'Lucas_Falcons x Tigers_12-07-2026_Goal',
      'demo.f2': 'Lucas_Falcons x Tigers_12-07-2026_Dribble',
      'demo.f3': 'Lucas_Falcons x Tigers_12-07-2026_Great play',
      'demo.f4': 'Lucas_Falcons x Tigers_12-07-2026_Goal 2',
      'f1.label': 'HOW IT WORKS',
      'f1.h2': 'Mark the play without taking your eyes off the game',
      'f1.p': 'Tap Mark the moment it happens — then pick the label (Goal, Dribble, Great Play, whatever you want) and Clipit saves the exact clip. No pausing the recording, no searching later.',
      'f1.li1': 'Real-time marking, one tap',
      'f1.li2': 'Pick the label after marking — fully customizable',
      'f1.li3': 'Works for any sport',
      'f2.label': 'AFTER THE GAME',
      'f2.h2': 'From final whistle to ready clip in under a minute',
      'f2.p': 'Game over? Clipit has already sorted every marked moment and generates a clip for each one — ready to send to the group chat, post on Instagram or send to the coach.',
      'n.h3': 'Every clip comes out already named',
      'n.p': 'No more files called “VID_0042”. Clipit renames each clip by itself with the athlete’s name, the teams, the date and the label you used. You know what it is before you even open it.',
      'n.athlete': 'athlete', 'n.teams': 'Falcons x Tigers', 'n.game': 'teams', 'n.date': '12-07-2026', 'n.dateL': 'date', 'n.tag': 'Goal', 'n.tagL': 'label',
      'f2.li1': 'Automatic cutting, no editing needed',
      'f2.li2': 'Share straight to WhatsApp, Instagram, TikTok or any other social network',
      'f2.li3': 'All clips stay saved in the app',
      'c.label': 'YOUR WAY',
      'c.h2': 'You decide how long each play is',
      'c.p': 'Enter the athlete’s name once and choose how many seconds go into the clip before and after your mark. Clipit cuts it exactly that way.',
      'c.before': 'seconds before', 'c.mark': 'your mark', 'c.after': 'seconds after',
      'f3.label': 'YOUR DATA',
      'f3.h2': 'The video is yours. It stays on your phone.',
      'f3.p': 'Clipit never uploads your videos to any cloud or public gallery. Everything is processed and stored right on your phone — only you decide who to share it with.',
      'f4.label': 'ANY SPORT',
      'f4.h2': 'Soccer, volleyball, basketball — the labels are yours',
      'f4.p': 'No matter the sport: you create the labels your way and Clipit adapts.',
      'f4.sportsMore': 'And any other sport you want',
      'f4.langsLabel': 'Available in 7 languages',
      'cta.h2': 'Start recording<br>your <span class="grad-text">best plays</span>',
      'footer.privacy': 'Privacy Policy',
      'footer.legal': 'Apple and App Store are trademarks of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.'
    }
  };

  var SPORTS = {
    pt: ['Futebol', 'Vôlei', 'Basquete', 'Tênis', 'Padel', 'Surfe', 'Skate', 'Natação', 'Boxe', 'MMA/Artes Marciais', 'Futebol Americano', 'Flag Football', 'Rugby', 'Atletismo', 'Ginástica', 'Dança', 'Beisebol', 'Softbol', 'Golfe', 'Tênis de Mesa', 'Badminton', 'Pickleball', 'BMX', 'Esqui', 'Snowboard', 'Hóquei no Gelo', 'Hóquei sobre Grama', 'Lacrosse', 'Netball', 'Polo Aquático', 'Saltos Ornamentais', 'Hipismo', 'Esgrima', 'Patinação Artística', 'Cheerleading', 'Cross Country', 'Luta Olímpica', 'Esports'],
    en: ['Soccer', 'Volleyball', 'Basketball', 'Tennis', 'Padel', 'Surfing', 'Skateboarding', 'Swimming', 'Boxing', 'MMA/Martial Arts', 'Football', 'Flag Football', 'Rugby', 'Track & Field', 'Gymnastics', 'Dance', 'Baseball', 'Softball', 'Golf', 'Table Tennis', 'Badminton', 'Pickleball', 'BMX', 'Skiing', 'Snowboarding', 'Ice Hockey', 'Field Hockey', 'Lacrosse', 'Netball', 'Water Polo', 'Diving', 'Equestrian', 'Fencing', 'Figure Skating', 'Cheerleading', 'Cross Country', 'Wrestling', 'Esports']
  };

  var BADGES = {
    pt: {
      apple: ['https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/pt-br', 'Baixar na App Store'],
      google: ['https://play.google.com/intl/en_us/badges/static/images/badges/pt-br_badge_web_generic.png', 'Disponível no Google Play']
    },
    en: {
      apple: ['https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us', 'Download on the App Store'],
      google: ['https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png', 'Get it on Google Play']
    }
  };

  function ticker(id, list) {
    var el = document.getElementById(id);
    if (!el) return;
    var html = list.map(function (s) { return '<span>' + s.replace('&', '&amp;') + '</span>'; }).join('');
    el.innerHTML = html + html; // duplicado para o giro não ter emenda
  }

  function setLang(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = I18N[lang][el.getAttribute('data-i18n')];
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    document.querySelectorAll('[data-badge]').forEach(function (img) {
      var badge = BADGES[lang][img.dataset.badge];
      if (img.getAttribute('src') !== badge[0]) img.setAttribute('src', badge[0]);
      img.alt = badge[1];
    });
    // a página de afiliados abre no mesmo idioma
    document.getElementById('affLink').href = '/affiliates-clipit-sports/?lang=' + lang;
    var shot = document.getElementById('cfgShot');
    shot.src = 'images/config-' + lang + '.webp';
    shot.alt = lang === 'pt' ? 'Tela de configurações do Clipit Sports' : 'Clipit Sports settings screen';
    var half = Math.ceil(SPORTS[lang].length / 2);
    ticker('ticker1', SPORTS[lang].slice(0, 14));
    ticker('ticker2', SPORTS[lang].slice(0, half));
    ticker('ticker3', SPORTS[lang].slice(half));
    try { localStorage.setItem('clipit_lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  var saved;
  try { saved = localStorage.getItem('clipit_lang'); } catch (e) {}
  setLang(saved === 'pt' || saved === 'en' ? saved : ((navigator.language || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en'));

  /* blocos aparecem ao rolar (threshold baixo: funciona também em tela pequena) */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* barra de progresso e fundo do topo */
  var bar = document.getElementById('progress');
  var nav = document.getElementById('nav');
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    nav.classList.toggle('solid', window.scrollY > 30);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* cronômetro da gravação de demonstração */
  var timer = document.getElementById('timer');
  var secs = 12 * 60 + 41;
  if (timer) setInterval(function () {
    secs += 1;
    var m = Math.floor(secs / 60), s = secs % 60;
    timer.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }, 1000);

  /* celular inclina seguindo o mouse (só no computador) */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.stage').forEach(function (stage) {
      var phone = stage.querySelector('.tilt');
      stage.addEventListener('mousemove', function (e) {
        var r = stage.getBoundingClientRect();
        phone.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 16 + 'deg');
        phone.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 10 + 'deg');
      });
      stage.addEventListener('mouseleave', function () {
        phone.style.setProperty('--rx', '0deg');
        phone.style.setProperty('--ry', '0deg');
      });
    });
  }
})();
