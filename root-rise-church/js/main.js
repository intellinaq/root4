// Root & Rise Church — shared site behaviour

document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      document.body.classList.remove('menu-open');
    }));
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* Filter chips (client-side show/hide by data-category) */
  document.querySelectorAll('.filter-bar').forEach(bar => {
    const chips = bar.querySelectorAll('.filter-chip');
    const targetSelector = bar.getAttribute('data-target');
    if (!targetSelector) return;
    const items = document.querySelectorAll(targetSelector);
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.getAttribute('data-filter');
        items.forEach(el => {
          const match = cat === 'all' || el.getAttribute('data-category') === cat;
          el.style.display = match ? '' : 'none';
        });
      });
    });
  });

  /* Reveal on scroll */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Language switcher ---------- */
  const langSwitch = document.querySelector('.lang-switch');
  if (langSwitch) {
    const langBtn = langSwitch.querySelector('.lang-btn');
    const langLabel = langSwitch.querySelector('.lang-label');
    const langButtons = langSwitch.querySelectorAll('.lang-menu button');

    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langSwitch.classList.toggle('open');
    });
    document.addEventListener('click', () => langSwitch.classList.remove('open'));

    const translations = {
      en: {
        label: 'EN', home:'Home', about:'About', ministries:'Ministries', messages:'Messages', events:'Events', stories:'Stories', give:'Give', contact:'Contact', watch:'Watch Sermons', plan:'Plan Your Visit',
        heroTitle:'You belong here.', heroLede:"A church for real people, real questions and a life worth living with Jesus.",
        footerExplore:'Explore', footerConnect:'Connect', footerSundays:'Sundays', tagline:'Find your people. Find your purpose. Follow Jesus.',
        'about.heroTitle':"We're ordinary people following an extraordinary Jesus.",
        'about.heroLede':"Root & Rise Church is a contemporary Christian church for ordinary people at every stage of life — and we'd love for you to be part of the story.",
        'ministries.heroTitle':"There's a place for you here.",
        'ministries.heroLede':"Whatever your age or stage of life, there's a way to belong at Root & Rise.",
        'visit.heroTitle':'Your first Sunday starts here.',
        'visit.heroLede':'No surprises. Just everything you need to know before you walk through the doors.',
        'give.heroTitle':'Generosity makes a difference.',
        'give.heroLede':"Everything we have is ultimately God's. When we give, we become part of something bigger than ourselves.",
        'contact.heroTitle':"We'd love to hear from you.",
        'contact.heroLede':"Questions, prayer requests, or just want to say hi — reach out below.",
        'events.heroTitle':"There's always something happening.",
        'events.heroLede':'From worship nights to community serve days — here\'s what\'s coming up.',
        'messages.heroTitle':'Messages for Monday, not just Sunday.',
        'messages.heroLede':'Catch up on a message, or go back and revisit one that stuck with you.',
        'stories.heroTitle':'Real people. Real stories.',
        'stories.heroLede':'Encouragement, honesty and a few things we wish someone had told us sooner.',
        'pillar.come.t':'Come', 'pillar.come.d':'You are welcome here.',
        'pillar.connect.t':'Connect', 'pillar.connect.d':'Find people who know your name.',
        'pillar.grow.t':'Grow', 'pillar.grow.d':'Become more like Jesus.',
        'pillar.go.t':'Go', 'pillar.go.d':'Make a difference with your life.',
        'min.rootkids.dhome':'Big faith. Big questions. Big fun. Sunday mornings.', 'min.rootkids.dmin':'Big faith. Big questions. Big fun.',
        'min.riseyouth.dhome':'Real faith. Real friendships. Real life. Fridays, 7:30pm.', 'min.riseyouth.dmin':'Real faith. Real friendships. Real life.',
        'min.collective.d':'Faith, friendship and figuring out life together.',
        'min.rootgroups.dhome':"Life wasn't meant to be lived alone. Groups across São Paulo.", 'min.rootgroups.dmin':"Life wasn't meant to be lived alone.",
        'min.worship.d':'Come expectant. Leave encouraged.',
        'min.care.d':'Sometimes you need more than a Sunday service.',
        'min.serve.d':'You have something to contribute.',
        'min.outreach.d':"Church isn't just what happens inside the building.",
        'min.rootsprogram.d':'A first step for anyone starting or restarting their faith.',
        'cta.learnMore':'Learn More', 'cta.imInterested':"I'm Interested",
        'cta.joinRootKids':'Join Root Kids', 'cta.findYouthGroup':'Find a Youth Group', 'cta.findMyGroup':'Find My Group',
        'cta.joinWorshipTeam':'Join the Worship Team', 'cta.talkToSomeone':'Talk to Someone', 'cta.serveWithUs':'Serve With Us',
        'cta.getInvolved':'Get Involved', 'cta.joinRoots':'Join Roots',
        'ev.wn1.cat':'Worship Night', 'ev.groups.cat':'Groups', 'ev.youth.cat':'Youth', 'ev.community.cat':'Community',
        'ev.kids.cat':'Kids', 'ev.ya.cat':'Young Adults', 'ev.church.cat':'Church', 'ev.wn2.cat':'Worship',
        'st.s1.cat':'Faith', 'st.s1.d':"Some seasons feel quiet. Here's what we've learned about staying present in them.",
        'st.s2.cat':'Family', 'st.s2.d':'Honest reflections from parents in our church family.',
        'st.s3.cat':'Faith', 'st.s3.d':"Doubt isn't the opposite of faith. It might be part of it.",
        'st.s4.cat':'Relationships', 'st.s4.d':'On the difference between being surrounded and being known.',
        'st.s5.cat':'Purpose', 'st.s5.d':"Courage isn't the absence of fear. It's moving anyway.",
        'st.s6.cat':'Life', 'st.s6.d':'How one invitation from a friend changed everything.'
      },
      zh: {
        label: '中文', home:'首页', about:'关于我们', ministries:'事工', messages:'信息', events:'活动', stories:'故事', give:'奉献', contact:'联系我们', watch:'观看讲道', plan:'计划访问',
        heroTitle:'你属于这里。', heroLede:'一间为真实的人、真实的问题、以及一段与耶稣同行的人生而存在的教会。',
        footerExplore:'探索', footerConnect:'联系', footerSundays:'主日聚会', tagline:'找到你的同行者，找到你的使命，跟随耶稣。',
        'about.heroTitle':'我们是跟随非凡耶稣的平凡人。',
        'about.heroLede':'Root & Rise 教会是一间为处于人生各个阶段的普通人而设的当代基督教会——我们很乐意你成为这个故事的一部分。',
        'ministries.heroTitle':'这里总有适合你的地方。',
        'ministries.heroLede':'无论你的年龄或人生阶段如何，在 Root & Rise 都能找到归属。',
        'visit.heroTitle':'你的第一个主日，从这里开始。',
        'visit.heroLede':'没有意外——只有你踏进门前需要知道的一切。',
        'give.heroTitle':'慷慨带来改变。',
        'give.heroLede':'我们所拥有的一切终究都属于神。当我们奉献时，我们就成为了一件更大的事的一部分。',
        'contact.heroTitle':'我们很乐意听到你的声音。',
        'contact.heroLede':'问题、代祷需求，或只是想打个招呼——请在下方联系我们。',
        'events.heroTitle':'这里总有新鲜事在发生。',
        'events.heroLede':'从敬拜之夜到社区服务日——这里是近期的活动安排。',
        'messages.heroTitle':'不只是主日的信息，更是生活的信息。',
        'messages.heroLede':'错过了信息？回来重温那篇触动你的信息。',
        'stories.heroTitle':'真实的人。真实的故事。',
        'stories.heroLede':'鼓励、坦诚，还有一些我们希望早点知道的事。',
        'pillar.come.t':'来', 'pillar.come.d':'在这里，你是被欢迎的。',
        'pillar.connect.t':'连结', 'pillar.connect.d':'认识那些叫得出你名字的人。',
        'pillar.grow.t':'成长', 'pillar.grow.d':'活得更像耶稣。',
        'pillar.go.t':'差传', 'pillar.go.d':'用你的生命带来改变。',
        'min.rootkids.dhome':'大大的信心，大大的问题，大大的乐趣。主日早晨。', 'min.rootkids.dmin':'大大的信心，大大的问题，大大的乐趣。',
        'min.riseyouth.dhome':'真实的信仰，真实的友谊，真实的生活。周五晚上7:30。', 'min.riseyouth.dmin':'真实的信仰，真实的友谊，真实的生活。',
        'min.collective.d':'信仰、友谊，以及一起摸索人生。',
        'min.rootgroups.dhome':'人生不该独自度过。小组遍布圣保罗各地。', 'min.rootgroups.dmin':'人生不该独自度过。',
        'min.worship.d':'满怀期待地来，带着鼓励离开。',
        'min.care.d':'有时候，你需要的不只是主日聚会。',
        'min.serve.d':'你也有可以贡献的地方。',
        'min.outreach.d':'教会不只是发生在建筑物里的事。',
        'min.rootsprogram.d':'为任何开始或重新开始信仰旅程的人，迈出的第一步。',
        'cta.learnMore':'了解更多', 'cta.imInterested':'我有兴趣',
        'cta.joinRootKids':'加入 Root Kids', 'cta.findYouthGroup':'寻找青年小组', 'cta.findMyGroup':'寻找我的小组',
        'cta.joinWorshipTeam':'加入敬拜团队', 'cta.talkToSomeone':'与人倾谈', 'cta.serveWithUs':'与我们一起服事',
        'cta.getInvolved':'参与其中', 'cta.joinRoots':'加入 Roots',
        'ev.wn1.cat':'敬拜之夜', 'ev.groups.cat':'小组', 'ev.youth.cat':'青年', 'ev.community.cat':'社区',
        'ev.kids.cat':'儿童', 'ev.ya.cat':'青年成人', 'ev.church.cat':'教会', 'ev.wn2.cat':'敬拜',
        'st.s1.cat':'信仰', 'st.s1.d':'有些季节感觉很安静。这是我们学到的、如何在其中仍与神同在的功课。',
        'st.s2.cat':'家庭', 'st.s2.d':'来自教会大家庭中父母们的真诚分享。',
        'st.s3.cat':'信仰', 'st.s3.d':'怀疑并非信心的反面，也许它本身就是信心的一部分。',
        'st.s4.cat':'关系', 'st.s4.d':'被人群围绕，和真正被认识，是两回事。',
        'st.s5.cat':'使命', 'st.s5.d':'勇气不是没有恐惧，而是即便害怕仍然前行。',
        'st.s6.cat':'生命', 'st.s6.d':'一次朋友的邀请，如何改变了一切。'
      },
      es: {
        label: 'ES', home:'Inicio', about:'Nosotros', ministries:'Ministerios', messages:'Mensajes', events:'Eventos', stories:'Historias', give:'Ofrendar', contact:'Contacto', watch:'Ver Sermones', plan:'Planea tu Visita',
        heroTitle:'Aquí perteneces.', heroLede:'Una iglesia para personas reales, preguntas reales y una vida que vale la pena vivir con Jesús.',
        footerExplore:'Explorar', footerConnect:'Conectar', footerSundays:'Domingos', tagline:'Encuentra tu gente. Encuentra tu propósito. Sigue a Jesús.',
        'about.heroTitle':'Somos personas comunes que siguen a un Jesús extraordinario.',
        'about.heroLede':'Root & Rise es una iglesia cristiana contemporánea para personas comunes en cada etapa de la vida — y nos encantaría que formaras parte de esta historia.',
        'ministries.heroTitle':'Aquí hay un lugar para ti.',
        'ministries.heroLede':'Sin importar tu edad o etapa de vida, hay una forma de pertenecer en Root & Rise.',
        'visit.heroTitle':'Tu primer domingo comienza aquí.',
        'visit.heroLede':'Sin sorpresas. Solo todo lo que necesitas saber antes de cruzar la puerta.',
        'give.heroTitle':'La generosidad hace la diferencia.',
        'give.heroLede':'Todo lo que tenemos es, en última instancia, de Dios. Cuando damos, nos volvemos parte de algo más grande que nosotros mismos.',
        'contact.heroTitle':'Nos encantaría saber de ti.',
        'contact.heroLede':'Preguntas, peticiones de oración, o solo quieres saludar — contáctanos abajo.',
        'events.heroTitle':'Siempre hay algo sucediendo.',
        'events.heroLede':'Desde noches de adoración hasta días de servicio comunitario — esto es lo que se viene.',
        'messages.heroTitle':'Mensajes para el lunes, no solo para el domingo.',
        'messages.heroLede':'Ponte al día con un mensaje, o vuelve a ver uno que te marcó.',
        'stories.heroTitle':'Personas reales. Historias reales.',
        'stories.heroLede':'Ánimo, honestidad y algunas cosas que desearíamos que alguien nos hubiera dicho antes.',
        'pillar.come.t':'Ven', 'pillar.come.d':'Aquí eres bienvenido.',
        'pillar.connect.t':'Conecta', 'pillar.connect.d':'Encuentra personas que sepan tu nombre.',
        'pillar.grow.t':'Crece', 'pillar.grow.d':'Sé más como Jesús.',
        'pillar.go.t':'Ve', 'pillar.go.d':'Haz una diferencia con tu vida.',
        'min.rootkids.dhome':'Fe grande. Preguntas grandes. Diversión grande. Domingos por la mañana.', 'min.rootkids.dmin':'Fe grande. Preguntas grandes. Diversión grande.',
        'min.riseyouth.dhome':'Fe real. Amistades reales. Vida real. Viernes, 7:30pm.', 'min.riseyouth.dmin':'Fe real. Amistades reales. Vida real.',
        'min.collective.d':'Fe, amistad y descubrir la vida juntos.',
        'min.rootgroups.dhome':'La vida no estaba destinada a vivirse sola. Grupos en todo São Paulo.', 'min.rootgroups.dmin':'La vida no estaba destinada a vivirse sola.',
        'min.worship.d':'Ven con expectativa. Vete animado.',
        'min.care.d':'A veces necesitas más que un servicio dominical.',
        'min.serve.d':'Tienes algo que aportar.',
        'min.outreach.d':'La iglesia no es solo lo que pasa dentro del edificio.',
        'min.rootsprogram.d':'Un primer paso para cualquiera que comienza o retoma su fe.',
        'cta.learnMore':'Aprende Más', 'cta.imInterested':'Me Interesa',
        'cta.joinRootKids':'Únete a Root Kids', 'cta.findYouthGroup':'Encuentra un Grupo de Jóvenes', 'cta.findMyGroup':'Encuentra Mi Grupo',
        'cta.joinWorshipTeam':'Únete al Equipo de Alabanza', 'cta.talkToSomeone':'Habla con Alguien', 'cta.serveWithUs':'Sirve con Nosotros',
        'cta.getInvolved':'Involúcrate', 'cta.joinRoots':'Únete a Roots',
        'ev.wn1.cat':'Noche de Adoración', 'ev.groups.cat':'Grupos', 'ev.youth.cat':'Jóvenes', 'ev.community.cat':'Comunidad',
        'ev.kids.cat':'Niños', 'ev.ya.cat':'Jóvenes Adultos', 'ev.church.cat':'Iglesia', 'ev.wn2.cat':'Adoración',
        'st.s1.cat':'Fe', 'st.s1.d':'Algunas temporadas se sienten silenciosas. Esto es lo que hemos aprendido sobre permanecer presentes en ellas.',
        'st.s2.cat':'Familia', 'st.s2.d':'Reflexiones honestas de padres en nuestra familia de iglesia.',
        'st.s3.cat':'Fe', 'st.s3.d':'La duda no es lo opuesto a la fe. Podría ser parte de ella.',
        'st.s4.cat':'Relaciones', 'st.s4.d':'Sobre la diferencia entre estar rodeado y ser conocido.',
        'st.s5.cat':'Propósito', 'st.s5.d':'El coraje no es la ausencia de miedo. Es avanzar de todos modos.',
        'st.s6.cat':'Vida', 'st.s6.d':'Cómo una invitación de un amigo lo cambió todo.'
      },
      pt: {
        label: 'PT', home:'Início', about:'Sobre', ministries:'Ministérios', messages:'Mensagens', events:'Eventos', stories:'Histórias', give:'Doar', contact:'Contato', watch:'Assistir Sermões', plan:'Planeje sua Visita',
        heroTitle:'Você pertence aqui.', heroLede:'Uma igreja para pessoas reais, perguntas reais e uma vida que vale a pena viver com Jesus.',
        footerExplore:'Explorar', footerConnect:'Conectar', footerSundays:'Domingos', tagline:'Encontre sua gente. Encontre seu propósito. Siga Jesus.',
        'about.heroTitle':'Somos pessoas comuns seguindo um Jesus extraordinário.',
        'about.heroLede':'A Root & Rise é uma igreja cristã contemporânea para pessoas comuns em cada fase da vida — e adoraríamos que você fizesse parte dessa história.',
        'ministries.heroTitle':'Aqui há um lugar para você.',
        'ministries.heroLede':'Seja qual for sua idade ou fase da vida, há uma forma de pertencer na Root & Rise.',
        'visit.heroTitle':'Seu primeiro domingo começa aqui.',
        'visit.heroLede':'Sem surpresas. Só tudo o que você precisa saber antes de entrar pela porta.',
        'give.heroTitle':'A generosidade faz a diferença.',
        'give.heroLede':'Tudo o que temos é, em última instância, de Deus. Quando damos, nos tornamos parte de algo maior do que nós mesmos.',
        'contact.heroTitle':'Adoraríamos ouvir você.',
        'contact.heroLede':'Perguntas, pedidos de oração, ou só quer dizer oi — fale conosco abaixo.',
        'events.heroTitle':'Sempre tem algo acontecendo.',
        'events.heroLede':'De noites de adoração a dias de serviço comunitário — veja o que vem por aí.',
        'messages.heroTitle':'Mensagens para a segunda-feira, não só para o domingo.',
        'messages.heroLede':'Coloque-se em dia com uma mensagem, ou reveja uma que tocou você.',
        'stories.heroTitle':'Pessoas reais. Histórias reais.',
        'stories.heroLede':'Encorajamento, honestidade e algumas coisas que gostaríamos que alguém nos tivesse contado antes.',
        'pillar.come.t':'Venha', 'pillar.come.d':'Aqui você é bem-vindo.',
        'pillar.connect.t':'Conecte-se', 'pillar.connect.d':'Encontre pessoas que sabem o seu nome.',
        'pillar.grow.t':'Cresça', 'pillar.grow.d':'Torne-se mais parecido com Jesus.',
        'pillar.go.t':'Vá', 'pillar.go.d':'Faça a diferença com sua vida.',
        'min.rootkids.dhome':'Fé grande. Perguntas grandes. Diversão grande. Domingos de manhã.', 'min.rootkids.dmin':'Fé grande. Perguntas grandes. Diversão grande.',
        'min.riseyouth.dhome':'Fé real. Amizades reais. Vida real. Sextas-feiras, 19h30.', 'min.riseyouth.dmin':'Fé real. Amizades reais. Vida real.',
        'min.collective.d':'Fé, amizade e descobrindo a vida juntos.',
        'min.rootgroups.dhome':'A vida não deveria ser vivida sozinha. Grupos por toda São Paulo.', 'min.rootgroups.dmin':'A vida não deveria ser vivida sozinha.',
        'min.worship.d':'Venha com expectativa. Saia encorajado.',
        'min.care.d':'Às vezes você precisa de mais do que um culto de domingo.',
        'min.serve.d':'Você tem algo a contribuir.',
        'min.outreach.d':'A igreja não é só o que acontece dentro do prédio.',
        'min.rootsprogram.d':'Um primeiro passo para quem está começando ou recomeçando sua fé.',
        'cta.learnMore':'Saiba Mais', 'cta.imInterested':'Tenho Interesse',
        'cta.joinRootKids':'Participe do Root Kids', 'cta.findYouthGroup':'Encontre um Grupo de Jovens', 'cta.findMyGroup':'Encontre Meu Grupo',
        'cta.joinWorshipTeam':'Participe do Ministério de Louvor', 'cta.talkToSomeone':'Fale com Alguém', 'cta.serveWithUs':'Sirva Conosco',
        'cta.getInvolved':'Envolva-se', 'cta.joinRoots':'Participe do Roots',
        'ev.wn1.cat':'Noite de Adoração', 'ev.groups.cat':'Grupos', 'ev.youth.cat':'Jovens', 'ev.community.cat':'Comunidade',
        'ev.kids.cat':'Crianças', 'ev.ya.cat':'Jovens Adultos', 'ev.church.cat':'Igreja', 'ev.wn2.cat':'Adoração',
        'st.s1.cat':'Fé', 'st.s1.d':'Algumas estações parecem silenciosas. Aqui está o que aprendemos sobre permanecer presentes nelas.',
        'st.s2.cat':'Família', 'st.s2.d':'Reflexões honestas de pais da nossa família de igreja.',
        'st.s3.cat':'Fé', 'st.s3.d':'A dúvida não é o oposto da fé. Ela pode fazer parte dela.',
        'st.s4.cat':'Relacionamentos', 'st.s4.d':'Sobre a diferença entre estar cercado de gente e ser realmente conhecido.',
        'st.s5.cat':'Propósito', 'st.s5.d':'Coragem não é a ausência de medo. É seguir em frente mesmo assim.',
        'st.s6.cat':'Vida', 'st.s6.d':'Como um convite de um amigo mudou tudo.'
      }
    };

    const applyLang = (code) => {
      const dict = translations[code] || translations.en;
      if (langLabel) langLabel.textContent = dict.label;
      langButtons.forEach(b => b.classList.toggle('active', b.dataset.lang === code));
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
      localStorage.setItem('rr-lang', code);
      document.documentElement.lang = code;
    };

    langButtons.forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    const saved = localStorage.getItem('rr-lang');
    if (saved) applyLang(saved);
  }

  /* ---------- Modal system ---------- */
  document.querySelectorAll('[data-modal-open]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const id = trigger.getAttribute('data-modal-open');
      const overlay = document.getElementById(id);
      if (overlay) overlay.classList.add('open');
      document.body.classList.add('menu-open');
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    const close = () => { overlay.classList.remove('open'); document.body.classList.remove('menu-open'); };
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelectorAll('[data-modal-close]').forEach(btn => btn.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  });

  /* Simple demo form handling (no backend wired up yet) */
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-success');
      form.querySelectorAll('input, textarea, select').forEach(f => f.disabled = true);
      if (note) note.style.display = 'block';
      form.querySelector('button[type="submit"]')?.setAttribute('disabled', 'true');
    });
  });

});
