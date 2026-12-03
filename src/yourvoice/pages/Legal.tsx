import { useApp } from '../lib/context'

export function Terms() {
  const { t } = useApp()
  
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="card">
        <h1 className="text-4xl font-bold text-ink mb-8">
          {t('Terms of Service', 'Amabwiriza y\'imikoreshereze')}
        </h1>
        
        <div className="space-y-8 text-soft">
          {/* Last Updated */}
          <p className="text-sm text-soft">
            {t('Last Updated: December 2, 2024', 'Byavuguruwe: Ukuboza 2, 2024')}
          </p>
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('1. Introduction', '1. Intangiriro')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'Welcome to YourVoice. By using our platform, you agree to these terms. YourVoice is a mental health support platform designed for people in Rwanda. It provides AI-powered conversations, crisis resources, and connections to professional help.',
                'Murakaza neza kuri YourVoice. Ugukoresha urubuga rwacu, wemera aya mabwiriza. YourVoice ni urubuga rufasha ubuzima bwo mu mutwe rwagenewe abantu mu Rwanda. Rutanga ibiganiro bifashijwe na AI, ibikoresho by\'ubutabazi, n\'ukuhuzwa n\'ubufasha bw\'inzobere.'
              )}
            </p>
          </section>
          
          {/* Prototype Disclaimer */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('2. Prototype Status', '2. Ibyerekeye Prototype')}
            </h2>
            <div className="bg-sun-soft p-6 rounded-xl">
              <p className="font-semibold text-ink mb-2">
                ⚠️ {t('Important Notice:', 'Icy\'ingenzi:')}
              </p>
              <p className="leading-relaxed">
                {t(
                  'This is a UI prototype for demonstration and testing purposes. While functional, it is not a replacement for professional mental health care. If you are experiencing a mental health crisis, please contact emergency services (112) or the GBV Hotline (3512) immediately.',
                  'Iyi ni prototype yo kwerekana no kugerageza. Nubwo ikora neza, ntiyasimbuye ubuvuzi bw\'ubuzima bwo mu mutwe. Niba uri mu bibazo by\'ubuzima bwo mu mutwe, hamagara serivisi z\'ubutabazi (112) cyangwa umurongo w\'ihohoterwa rishingiye ku gitsina (3512) ako kanya.'
                )}
              </p>
            </div>
          </section>
          
          {/* Anonymous Account */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('3. Anonymous Accounts', '3. Konti zihishe')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t(
                'YourVoice uses an anonymous ID system. You are not required to provide any personal information such as your name, email, or phone number. Your anonymous ID (format: YV-XXXXX) is your only identifier.',
                'YourVoice ikoresha sisitemu y\'indangamuntu yihishe. Ntabwo usabwa gutanga amakuru yihariye nk\'izina ryawe, imeri, cyangwa nimero ya telefoni. Indangamuntu yawe yihishe (format: YV-XXXXX) ni yo indangamuntu yawe yonyine.'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('You are responsible for keeping your ID secure', 'Ushinzwe kubika ID yawe neza')}</li>
              <li>{t('Loss of your ID may result in loss of access to your conversations', 'Gutakaza ID yawe bishobora gutuma utabona ibiganiro byawe')}</li>
              <li>{t('Use security questions to recover your ID if forgotten', 'Koresha ibibazo by\'umutekano kugira ngo ugarure ID yawe uyitaye')}</li>
            </ul>
          </section>
          
          {/* Acceptable Use */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('4. Acceptable Use', '4. Imikoreshereze yemewe')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t('You agree to use YourVoice only for lawful purposes. You may not:', 'Wemera gukoresha YourVoice mu mpamvu zemewe gusa. Ntushobora:')}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('Use the platform to harm yourself or others', 'Gukoresha urubuga kugira ngo wangize wowe cyangwa abandi')}</li>
              <li>{t('Share content that is illegal, abusive, or harmful', 'Gusangira ibiri mu amategeko, ibiturumbura, cyangwa bikangiza')}</li>
              <li>{t('Attempt to access other users\' accounts or data', 'Kugerageza kubona konti cyangwa amakuru y\'abandi bakoresha')}</li>
              <li>{t('Interfere with the platform\'s security or functionality', 'Kubuza umutekano cyangwa imikorere y\'urubuga')}</li>
            </ul>
          </section>
          
          {/* AI Limitations */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('5. AI Limitations', '5. Aho AI ihagaze')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'Our AI therapist is a tool to provide emotional support and information. It is NOT a licensed therapist or medical professional. The AI may make mistakes or provide incomplete information. Always verify important information with qualified professionals.',
                'Umuvuzi wacu wa AI ni igikoresho cyo gutanga ubufasha bw\'amarangamutima n\'amakuru. NTABWO ari umuvuzi wemewe cyangwa inzobere z\'ubuvuzi. AI ishobora gukora amakosa cyangwa gutanga amakuru atageze ku mugaragaro. Buri gihe emeza amakuru y\'ingenzi hamwe n\'inzobere zabihuje ibyangombwa.'
              )}
            </p>
          </section>
          
          {/* Crisis Resources */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('6. Crisis Resources', '6. Ibikoresho by\'ubutabazi')}
            </h2>
            <div className="bg-rose-soft p-6 rounded-xl">
              <p className="font-semibold text-ink mb-4">
                🚨 {t('Emergency Contacts in Rwanda:', 'Nimero z\'ubutabazi mu Rwanda:')}
              </p>
              <ul className="space-y-2">
                <li className="font-semibold">
                  <strong>112</strong> - {t('Emergency Services', 'Serivisi z\'ubutabazi')}
                </li>
                <li className="font-semibold">
                  <strong>3512</strong> - {t('GBV Hotline', 'Umurongo w\'ihohoterwa rishingiye ku gitsina')}
                </li>
                <li className="font-semibold">
                  <strong>116</strong> - {t('Child Helpline', 'Umurongo w\'abana')}
                </li>
                <li className="font-semibold">
                  <strong>+250 788 386 200</strong> - {t('Isange One Stop Center (CHUK)', 'Isange One Stop Center (CHUK)')}
                </li>
              </ul>
            </div>
          </section>
          
          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('7. Termination', '7. Kurangiza')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'You may stop using YourVoice at any time. We reserve the right to suspend or terminate access for violations of these terms or for any other reason at our discretion.',
                'Urashobora guhagarika gukoresha YourVoice igihe icyo ari cyo cyose. Dufite uburenganzira bwo guhagarika cyangwa kurangiza uburyo bwo kwinjira ku buryo butubahiriza aya mabwiriza cyangwa impamvu izindi ku bushake bwacu.'
              )}
            </p>
          </section>
          
          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('8. Changes to Terms', '8. Guhindura amabwiriza')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the new terms.',
                'Dushobora kuvugurura aya mabwiriza igihe na gihe. Gukomeza gukoresha urubuga nyuma y\'impinduka bivuze ko wemera amabwiriza mashya.'
              )}
            </p>
          </section>
          
          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('9. Contact Us', '9. Twandikire')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'If you have questions about these terms, please contact us through the support section of the platform.',
                'Niba ufite ibibazo ku byo aya mabwiriza, nyamuneka twandikire ukoresheje igice cy\'ubufasha cy\'urubuga.'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export function Privacy() {
  const { t } = useApp()
  
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="card">
        <h1 className="text-4xl font-bold text-ink mb-8">
          {t('Privacy Policy', 'Politiki y\'ibanga')}
        </h1>
        
        <div className="space-y-8 text-soft">
          {/* Last Updated */}
          <p className="text-sm text-soft">
            {t('Last Updated: December 2, 2024', 'Byavuguruwe: Ukuboza 2, 2024')}
          </p>
          
          {/* Overview */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('1. Overview', '1. Incamake')}
            </h2>
            <div className="bg-leaf p-6 rounded-xl">
              <p className="font-semibold text-pine mb-2">
                🔒 {t('Privacy First', 'Ibanga rya mbere')}
              </p>
              <p className="leading-relaxed">
                {t(
                  'YourVoice is designed with privacy as a core principle. We collect minimal data and use an anonymous ID system to protect your identity. You are in control of your information.',
                  'YourVoice yashizweho ibanga nk\'ihame ry\'ibanze. Dukusanya amakuru make kandi dukoresha sisitemu y\'indangamuntu yihishe kugira ngo turinde umwirondoro wawe. Wowe uri ku mugaragaro kuri amakuru yawe.'
                )}
              </p>
            </div>
          </section>
          
          {/* What We Collect */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('2. Information We Collect', '2. Amakuru dukusanya')}
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-ink mb-3">
                  ✅ {t('What WE DO Collect:', 'Icyo dukusanya:')}
                </h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>{t('Anonymous ID (e.g., YV-ABC123) - stored locally in your browser', 'Indangamuntu yihishe (urugero, YV-ABC123) - ibitswe mu mushakisha wawe')}</li>
                  <li>{t('Conversation messages - stored locally by default', 'Ubutumwa bw\'ibiganiro - bubitswe mu mushakisha bwawe')}</li>
                  <li>{t('Security question answers - stored locally for account recovery', 'Ibisubizo by\'ibibazo by\'umutekano - bibitswe hafi kugira ngo ugarure konti')}</li>
                  <li>{t('Timestamps of conversations', 'Igihe ibiganiro byabereye')}</li>
                  <li>{t('Crisis reports (optional) - only if you choose to submit', 'Raporo z\'ubutabazi (byihitirwa) - gusa niba uhitamo gutanga')}</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-ink mb-3">
                  ❌ {t('What WE DO NOT Collect:', 'Icyo tutakusanya:')}
                </h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>{t('Real names', 'Amazina nyayo')}</li>
                  <li>{t('Email addresses', 'Aderesi za imeri')}</li>
                  <li>{t('Phone numbers', 'Nimero za telefoni')}</li>
                  <li>{t('Physical addresses', 'Aderesi z\'aho utuye')}</li>
                  <li>{t('IP addresses (not logged)', 'Aderesi za IP (ntizandikwa)')}</li>
                  <li>{t('Location data', 'Amakuru y\'aho uri')}</li>
                  <li>{t('Device fingerprints', 'Ikirango cy\'igikoresho cyawe')}</li>
                  <li>{t('Cookies (we don\'t use tracking cookies)', 'Cookies (ntidukoresha cookies zo gukurikirana)')}</li>
                </ul>
              </div>
            </div>
          </section>
          
          {/* Data Storage */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('3. How We Store Your Data', '3. Uko tubika amakuru yawe')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t(
                'By default, your conversations are stored LOCALLY in your browser using localStorage. This means:',
                'Mu buryo busanzwe, ibiganiro byawe bibitswe mu mushakisha wawe ukoresheje localStorage. Ibi bivuze:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('Data stays on YOUR device', 'Amakuru aguma ku gikoresho CYAWE')}</li>
              <li>{t('We cannot access your conversations', 'Ntidushobora kugera ku biganiro byawe')}</li>
              <li>{t('Data is not sent to our servers (unless you submit a crisis report)', 'Amakuru ntayoherezwa kuri seriveri zacu (keretse uba utanze raporo y\'ubutabazi)')}</li>
              <li>{t('You are in full control', 'Wowe uri ku mugaragaro')}</li>
            </ul>
            
            <div className="mt-6 bg-sun-soft p-6 rounded-xl">
              <p className="font-semibold text-ink mb-2">
                ⚠️ {t('Important:', 'Icy\'ingenzi:')}
              </p>
              <p className="leading-relaxed">
                {t(
                  'If you clear your browser data or use a different device, your conversations will not be accessible unless you have saved your anonymous ID.',
                  'Niba usibe amakuru y\'umushakisha cyangwa ukoresha ikindi gikoresho, ibiganiro byawe ntibizaboneka keretse uba ubitse indangamuntu yawe yihishe.'
                )}
              </p>
            </div>
          </section>
          
          {/* Database Storage */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('4. Database Storage (Optional)', '4. Kubika mu kububiko (Byihitirwa)')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t(
                'In certain situations, data IS saved to our database:',
                'Mu bihe bimwe na bimwe, amakuru ABITSWE mu kububiko cyacu:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('When you submit a crisis report - so professionals can respond', 'Iyo utanze raporo y\'ubutabazi - kugira ngo inzobere zisubize')}</li>
              <li>{t('When you opt-in to cloud backup (future feature)', 'Iyo uhitamo kubika mu butaka (feature izaza)')}</li>
              <li>{t('Professional accounts (NGO staff) - standard authentication', 'Konti z\'inzobere (abakozi ba NGO) - kwemeza bisanzwe')}</li>
            </ul>
            
            <p className="mt-4 leading-relaxed">
              {t(
                'Database storage is SECURE and encrypted. Only authorized professionals can access crisis reports.',
                'Kubika mu kububiko ni UMUTEKANO kandi byashinganye. Inzobere zemerewe gusa ni zo zishobora kubona raporo z\'ubutabazi.'
              )}
            </p>
          </section>
          
          {/* AI Processing */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('5. AI Processing', '5. Gutunganya na AI')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'Your messages are sent to AI services (Groq, Hugging Face) for processing. These services:',
                'Ubutumwa bwawe bwoherezwa kuri serivisi za AI (Groq, Hugging Face) kugira ngo butunganywe. Izi serivisi:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>{t('Process your messages to generate responses', 'Tunganya ubutumwa bwawe kugira ngo utange ibisubizo')}</li>
              <li>{t('Do NOT permanently store your conversations', 'NTABWO zibika ibiganiro byawe burundu')}</li>
              <li>{t('Do NOT link messages to your real identity', 'NTABWO zihuza ubutumwa n\'umwirondoro wawe nyayo')}</li>
              <li>{t('Use encryption during transmission', 'Zikoresha encryption igihe ubutumwa bwoherezwa')}</li>
            </ul>
          </section>
          
          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('6. Your Privacy Rights', '6. Uburenganzira bwawe bw\'ibanga')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t('You have the right to:', 'Ufite uburenganzira bwo:')}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('Access your data at any time (stored locally)', 'Kubona amakuru yawe igihe icyo ari cyo cyose (bibitswe hafi)')}</li>
              <li>{t('Delete your data at any time', 'Gusiba amakuru yawe igihe icyo ari cyo cyose')}</li>
              <li>{t('Export your conversations', 'Kohereza ibiganiro byawe hanze')}</li>
              <li>{t('Request deletion of crisis reports from database', 'Gusaba gusiba raporo z\'ubutabazi mu kububiko')}</li>
              <li>{t('Use the platform completely anonymously', 'Gukoresha urubuga muri rusange wihishe')}</li>
            </ul>
          </section>
          
          {/* Security */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('7. Security Measures', '7. Ingamba z\'umutekano')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'We use industry-standard security measures including encryption, secure connections (HTTPS), and regular security audits. However, no system is 100% secure. Keep your anonymous ID safe.',
                'Dukoresha ingamba z\'umutekano zo ku rwego rw\'inganda harimo encryption, ibihuza byizewe (HTTPS), n\'isuzuma risanzwe ry\'umutekano. Ariko, nta sisitemu ifite umutekano wa 100%. Bika indangamuntu yawe yihishe neza.'
              )}
            </p>
          </section>
          
          {/* Children */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('8. Children\'s Privacy', '8. Ibanga ry\'abana')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'YourVoice is intended for users of all ages, including minors. We do not knowingly collect personal information from children. If you are under 18, please use this platform with the knowledge of a parent or guardian.',
                'YourVoice igenewe abakoresha bose, harimo n\'abana. Ntidukusanya amakuru yihariye y\'abana tubizi. Niba ufite munsi y\'imyaka 18, nyamuneka koresha urubuga uzi umubyeyi cyangwa umuvugizi wawe.'
              )}
            </p>
          </section>
          
          {/* Changes */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('9. Changes to Privacy Policy', '9. Guhindura politiki y\'ibanga')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'We may update this privacy policy from time to time. We will notify users of significant changes through the platform.',
                'Dushobora kuvugurura iyi politiki y\'ibanga igihe na gihe. Tuzamenyesha abakoresha impinduka zikomeye binyuze ku rubuga.'
              )}
            </p>
          </section>
          
          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('10. Contact Us', '10. Twandikire')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'If you have questions about privacy, please contact us through the support section or submit a report.',
                'Niba ufite ibibazo ku byo ibanga, nyamuneka twandikire ukoresheje igice cy\'ubufasha cyangwa utange raporo.'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export function Compliance() {
  const { t } = useApp()
  
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="card">
        <h1 className="text-4xl font-bold text-ink mb-8">
          {t('Legal Compliance', 'Kubahiriza amategeko')}
        </h1>
        
        <div className="space-y-8 text-soft">
          {/* Last Updated */}
          <p className="text-sm text-soft">
            {t('Last Updated: December 2, 2024', 'Byavuguruwe: Ukuboza 2, 2024')}
          </p>
          
          {/* Overview */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('1. Overview', '1. Incamake')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'YourVoice is committed to operating in compliance with all applicable laws and regulations in Rwanda and internationally. This includes data protection, mental health services, and digital platform regulations.',
                'YourVoice yiyemeje gukorera mu kubahiriza amategeko yose akurikizwa mu Rwanda no ku rwego mpuzamahanga. Ibi birimo kurinda amakuru, serivisi z\'ubuzima bwo mu mutwe, n\'amabwiriza y\'urubuga rwa digitale.'
              )}
            </p>
          </section>
          
          {/* Rwanda Laws */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('2. Rwanda Legal Framework', '2. Amategeko mu Rwanda')}
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-ink mb-2">
                  {t('Data Protection Law', 'Itegeko ryo kurinda amakuru')}
                </h3>
                <p className="leading-relaxed">
                  {t(
                    'YourVoice complies with Rwanda\'s Law N° 058/2021 relating to the protection of personal data and privacy. We implement appropriate technical and organizational measures to protect user data.',
                    'YourVoice ikurikiza itegeko N° 058/2021 ryo kurinda amakuru yihariye n\'ibanga mu Rwanda. Dushyira mu bikorwa ingamba zikwiriye za tekiniki n\'imitunganyirize kugira ngo turinde amakuru y\'abakoresha.'
                  )}
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-ink mb-2">
                  {t('Mental Health Services', 'Serivisi z\'ubuzima bwo mu mutwe')}
                </h3>
                <p className="leading-relaxed">
                  {t(
                    'We work in coordination with recognized mental health organizations in Rwanda and follow guidelines from the Rwanda Biomedical Center (RBC) for mental health support services.',
                    'Dukorana n\'imiryango yemewe ishinzwe ubuzima bwo mu mutwe mu Rwanda kandi dukurikiza amabwiriza y\'ikigo cy\'ubuzima mu Rwanda (RBC) ku byo serivisi zo gufasha ubuzima bwo mu mutwe.'
                  )}
                </p>
              </div>
            </div>
          </section>
          
          {/* GDPR Compliance */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('3. GDPR Compliance', '3. Kubahiriza GDPR')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t(
                'While primarily serving Rwanda, YourVoice adheres to GDPR principles for all users:',
                'Nubwo ahanini dukorera mu Rwanda, YourVoice ikurikiza amahame ya GDPR ku bakoresha bose:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('Lawfulness, fairness, and transparency', 'Kuba mu mategeko, ukuri, n\'ubutabanguko')}</li>
              <li>{t('Purpose limitation - data collected for specific purposes', 'Intego ntarengwa - amakuru yakusanyijwe mu ntego zihariye')}</li>
              <li>{t('Data minimization - only essential data collected', 'Kugabanya amakuru - amakuru y\'ibanze gusa yakusanyijwe')}</li>
              <li>{t('Accuracy - keeping data accurate and up-to-date', 'Ukuri - kubika amakuru y\'ukuri kandi y\'igihe')}</li>
              <li>{t('Storage limitation - data kept only as long as necessary', 'Kubika ntarengwa - amakuru abikwa igihe gikenewe gusa')}</li>
              <li>{t('Integrity and confidentiality', 'Ubunyangamugayo n\'ibanga')}</li>
              <li>{t('Accountability - we are responsible for compliance', 'Icyemezo - dufite inshingano zo kubahiriza')}</li>
            </ul>
          </section>
          
          {/* Child Protection */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('4. Child Protection', '4. Kurinda abana')}
            </h2>
            <div className="bg-sun-soft p-6 rounded-xl">
              <p className="leading-relaxed">
                {t(
                  'YourVoice takes child protection seriously. We comply with Rwanda\'s laws on child protection and international standards (UNCRC). If we become aware of potential child abuse through crisis reports, we follow mandatory reporting protocols to appropriate authorities.',
                  'YourVoice ifata kurinda abana nk\'ikintu cy\'ingenzi. Dukurikiza amategeko y\'u Rwanda yo kurinda abana n\'amahame mpuzamahanga (UNCRC). Niba twamenye ko hari ihohoterwa rishingiye ku bana binyuze muri raporo z\'ubutabazi, dukurikiza inzira zo gutanga raporo ku nzego zibifitiye ububasha.'
                )}
              </p>
            </div>
          </section>
          
          {/* AI Ethics */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('5. AI Ethics and Responsibility', '5. Imyitwarire ya AI n\'inshingano')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t(
                'We are committed to responsible AI use:',
                'Twiyemeje gukoresha AI mu buryo bufite inshingano:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('Transparency about AI limitations', 'Ubutabanguko ku byo AI ishobora')}</li>
              <li>{t('No discrimination or bias in AI responses', 'Nta ivangura cyangwa kubogama mu bisubizo bya AI')}</li>
              <li>{t('Human oversight of crisis situations', 'Gukurikirana abantu mu bihe by\'ubutabazi')}</li>
              <li>{t('Clear disclosure that AI is not a replacement for professional care', 'Kwerekana neza ko AI itasimbuye ubuvuzi bw\'inzobere')}</li>
              <li>{t('Regular audits of AI safety and accuracy', 'Isuzuma risanzwe ry\'umutekano n\'ukuri bwa AI')}</li>
            </ul>
          </section>
          
          {/* Mandatory Reporting */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('6. Mandatory Reporting', '6. Raporo zitegetswe')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'In accordance with Rwanda law, we have mandatory reporting obligations for certain situations including:',
                'Dukurikije amategeko y\'u Rwanda, dufite inshingano zo gutanga raporo mu bihe bimwe na bimwe harimo:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>{t('Imminent risk of suicide or self-harm', 'Ibyago byo kwiyahura cyangwa kwikomeretsa')}</li>
              <li>{t('Child abuse or neglect', 'Ihohoterwa rishingiye ku bana cyangwa kutitaho')}</li>
              <li>{t('Gender-based violence', 'Ihohoterwa rishingiye ku gitsina')}</li>
              <li>{t('Other situations where life is in immediate danger', 'Ibindi bihe aho ubuzima buri mu kaga ako kanya')}</li>
            </ul>
            
            <p className="mt-4 leading-relaxed">
              {t(
                'Users are informed when crisis reports are submitted to authorities.',
                'Abakoresha bamenyeshwa igihe raporo z\'ubutabazi zatanzwe ku nzego zibifitiye ububasha.'
              )}
            </p>
          </section>
          
          {/* Partner Organizations */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('7. Partner Organizations', '7. Imiryango ifatanyabikorwa')}
            </h2>
            <p className="leading-relaxed mb-4">
              {t(
                'YourVoice works with recognized organizations:',
                'YourVoice ikorana n\'imiryango yemewe:'
              )}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{t('Isange One Stop Centers', 'Isange One Stop Centers')}</li>
              <li>{t('Rwanda National Police - GBV Unit', 'Polisi y\'u Rwanda - Ishami ry\'ihohoterwa rishingiye ku gitsina')}</li>
              <li>{t('Ministry of Health - Mental Health Division', 'Minisiteri y\'ubuzima - Ishami ry\'ubuzima bwo mu mutwe')}</li>
              <li>{t('Local NGOs providing mental health services', 'NGO z\'aho ifite serivisi z\'ubuzima bwo mu mutwe')}</li>
            </ul>
          </section>
          
          {/* Accessibility */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('8. Accessibility', '8. Kuboneka')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'We strive to make YourVoice accessible to all users, including those with disabilities. We follow WCAG 2.1 guidelines and continuously work to improve accessibility features.',
                'Turimo kwifuza ko YourVoice ibonetse abakoresha bose, harimo n\'abantu bafite ubumuga. Dukurikiza amabwiriza ya WCAG 2.1 kandi dukomeje gukora kugira ngo tunoze ibikoresho byo kuboneka.'
              )}
            </p>
          </section>
          
          {/* Changes */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('9. Updates to Compliance', '9. Kuvugurura kubahiriza')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'We regularly review and update our compliance practices to reflect changes in law and best practices. Users will be notified of significant changes.',
                'Dusubiramo kandi dukavugurura ibyo dukora mu kubahiriza kugira ngo byerekane impinduka mu mategeko n\'imyitwarire myiza. Abakoresha bazamenyeshwa impinduka zikomeye.'
              )}
            </p>
          </section>
          
          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {t('10. Compliance Inquiries', '10. Ibibazo ku kubahiriza')}
            </h2>
            <p className="leading-relaxed">
              {t(
                'For questions about legal compliance, data protection, or regulatory matters, please contact us through official channels.',
                'Ku bibazo ku byo kubahiriza amategeko, kurinda amakuru, cyangwa ibibazo by\'amategeko, nyamuneka twandikire ukoresheje inzira zitera gaciro.'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
