import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import ProductBanner from "./ProductBanner";
import { CertificateCoverage } from "../../components/audita/CertificateCoverage";

export const metadata: Metadata = { title: "Uma nova visão | IA Audita", robots: { index: false, follow: false }, alternates: { canonical: "/home-clara" } };
const app = "https://app.auditainteligente.com.br/";
const groups = [
  { title: "Inteligência artificial", label: "Conversas · Documentos · Resumos", icon: "chat-left-text", services: [
    { name: "Inteligência artificial Audita", text: "Converse, organize ideias e trabalhe com documentos. Apoio à leitura de PDFs e imagens, resumos, traduções, textos e identificação de cláusulas, datas e valores. Confira sempre as respostas geradas.", href: `${app}chat`, action: "Conhecer o assistente" },
  ] },
  { title: "Bancário", label: "Cobranças indevidas · Dívidas bancárias", icon: "bank", services: [
    { name: "Análise de cobranças indevidas", text: "Leitura de faturas e extratos para localizar seguros e tarifas não reconhecidos, organizar valores e documentos e preparar um relatório técnico em PDF. Conheça o escopo da análise para cartões e contas Itaú.", href: "/analise-cobrancas-indevidas", action: "Conhecer a análise de cobranças" },
    { name: "Auditoria de dívidas bancárias", text: "Conferência de contratos e extratos, organização de encargos e cálculos e preparação de um Relatório Técnico de Auditoria Financeira para apoiar a renegociação. O resultado depende da documentação e da avaliação de cada caso.", href: "/servicos/dividas-bancarias", action: "Conhecer a auditoria de dívidas" },
  ] },
  { title: "Benefícios e tributos", label: "Auxílio-acidente · PIS/PASEP · Isenção de IR", icon: "file-earmark-text", services: [
    { name: "Análise de auxílio-acidente", text: "Uma nova frente para organizar o histórico previdenciário e documentos médicos, identificar pontos para avaliação e simular possíveis valores. Conheça a proposta para quem ficou com limitações após um acidente.", status: "Em desenvolvimento", href: "/servicos/auxilio-acidente", action: "Conhecer a proposta" },
    { name: "Cotas antigas do PIS/PASEP", text: "Apoio a titulares e herdeiros na consulta de cotas do antigo fundo, de 1971 a 1988. Orientação para a consulta pública gratuita no REPIS, organização de documentos e acompanhamento assistido. Não se trata do abono salarial anual.", href: "/servicos/pis-pasep", action: "Conhecer a assistência" },
    { name: "Isenção e restituição de IR", text: "Organização de laudos e comprovantes para avaliar a possibilidade de isenção por moléstia grave para aposentados, pensionistas e militares na reserva ou reforma. Requisitos e períodos de restituição dependem de análise profissional.", href: "/servicos/isencao-imposto-de-renda", action: "Conhecer o serviço" },
  ] },
  { title: "Certidões", label: "CPF e CNPJ · Estados e Brasil inteiro", icon: "file-earmark-text", services: [
    { name: "Análises de CPF e CNPJ", text: "Compare os preços e as fontes para analisar fornecedores, sócios, vendedores de imóveis e outras situações. Escolha uma análise avulsa ou um pacote para sua empresa.", href: "/analises-e-certidoes", action: "Comparar análises e preços" },
    { name: "Certidões e análise documental", text: "Consulte documentos de pessoas físicas e empresas em um estado, vários estados ou no pacote Brasil inteiro. Reúna as certidões disponíveis e avance para a análise documental conforme o escopo escolhido no aplicativo.", href: "/servicos/emissao-de-certidoes", action: "Conhecer a emissão de certidões" },
  ] },
  { title: "Imposto de Importação", label: "Auditoria do Imposto de Importação", icon: "briefcase", services: [
    { name: "Auditoria do Imposto de Importação", text: "Conferência de Invoice, Packing List e fichas técnicas, sugestões de NCM/TIPI e pesquisa de possíveis benefícios. Simulação de II e IPI com revisão humana, sem registro de DI/Duimp nem garantia de economia.", status: "Recebimento de documentos ainda não habilitado", href: "/servicos/auditoria-de-importacao", action: "Conhecer a auditoria de importação" },
  ] },
  { title: "Energia", label: "Conta de luz: revisão de cobranças", icon: "file-earmark-text", services: [
    { name: "Auditoria de contas de luz", text: "Conferência de consumo, tarifas, tributos e somas das faturas de residências e empresas. Histórico organizado e requerimento para avaliação pela distribuidora, sem envio automático ou garantia de restituição.", href: "/servicos/revisao-contas-de-luz", action: "Conhecer a auditoria de contas de luz" },
  ] },
  { title: "Imóveis", label: "Consulta Certidões do Imóvel", icon: "house", services: [
    { name: "Consulta Certidões do Imóvel", text: "Um ponto de partida para acessar informações imobiliárias. Canais e cobertura estão em validação; conheça as opções de pesquisa e as condições de disponibilidade.", status: "Em homologação", href: "/servicos/consulta-de-imoveis", action: "Consultar certidões do imóvel" },
  ] },
  { title: "Saúde e faturamento", label: "Auditoria de glosas", icon: "file-earmark-text", services: [
    { name: "Auditoria de glosas com IA", text: "Conferência de demonstrativos, faturamento, contratos e autorizações para entender divergências, organizar evidências e preparar relatórios e minutas de contestação para revisão.", status: "Em desenvolvimento", href: "/servicos/auditoria-de-glosas", action: "Conhecer a auditoria de glosas" },
  ] },
  { title: "Laudos", label: "Análise de exames · Atualização de processos judiciais", icon: "file-earmark-text", services: [
    { name: "Laudo para análise de exames", text: "Informações sobre o serviço de análise de exames. O módulo ainda não recebe arquivos ou solicitações.", status: "Em desenvolvimento", href: "/servicos/laudos-de-exames", action: "Conhecer o serviço" },
    { name: "Laudo para atualização de processos judiciais", text: "Informações sobre laudos para processos judiciais. O módulo ainda não recebe arquivos ou solicitações.", status: "", href: "/servicos/laudos-de-processos-judiciais", action: "Conhecer o serviço" },
  ] },
  { title: "Educação e descobertas", label: "Aventura · Aprendizado · Família", icon: "house", services: [
    { name: "Audita Kids — A jornada dos detetives", text: "Um universo planejado de jogos, descobertas pelo mundo, missões ambientais e figurinhas para aprender em família com Auditron.", status: "Em desenvolvimento", href: "/servicos/audita-kids", action: "Conhecer o Audita Kids" },
  ] },
];
// CNC/Peic, agosto de 2026: percentual entre famílias endividadas, não entre todas as famílias.
const debts = [["Cartão de crédito",85.1],["Carnês de lojas",15.8],["Crédito pessoal",13.1],["Financiamento de imóvel",9.5],["Financiamento de veículo",8.9],["Crédito consignado",7.3],["Cheque especial",3.2],["Outras dívidas",2.5]] as const;

export default function LightHome() {
  return <main className={styles.home}>
    <section className={`${styles.wrap} ${styles.hero}`}>
      <div className={styles.heroCopy}><p className={styles.eyebrow}>Inteligência a serviço das pessoas</p><h1>Informação complexa.<br/><em>Entendimento simples.</em></h1><p className={styles.lead}>Inteligência artificial, organização documental e análise técnica para transformar informações em decisões mais claras.</p><div className={styles.actions}><a className={styles.button} href="/central-de-servicos">Conheça nossas soluções</a><a className={styles.link} href="#sobre">Sobre a IA Audita</a></div></div>
      <div className={styles.heroArt} aria-hidden="true" />
      <div className={styles.statement}><p>Tecnologia para ler. Clareza para decidir.</p><span>Mais informação.<br/>Mais possibilidades.</span></div>
    </section>
    <ProductBanner />
    <CertificateCoverage />
    <section className={`${styles.wrap} ${styles.solutions}`} id="servicos"><div><p className={styles.eyebrow}>Nossas soluções</p><h2>Diferentes necessidades.<br/><em>O mesmo cuidado<br/>com a informação.</em></h2><p className={styles.lead}>A IA Audita aplica inteligência artificial e análise técnica para organizar documentos complexos e transformar informação em clareza, para pessoas físicas e jurídicas.</p><p className={styles.hint}>Explore cada área para conhecer os serviços.</p></div><div>{groups.map(group => <details className={styles.group} key={group.title}><summary><span className={styles.icon}><Image src={`/icons/${group.icon}.svg`} width={25} height={25} alt=""/></span><span><strong>{group.title}</strong><small>{group.label}</small></span><Image className={styles.arrow} src="/icons/arrow-right.svg" width={22} height={22} alt=""/></summary><div className={styles.serviceList}>{group.services.map(service => <article key={service.name}><h3>{service.name}</h3>{"status" in service && service.status && <span className={styles.status}>{service.status}</span>}<p>{service.text}</p>{service.href && <Link className={styles.link} href={service.href}>{service.action}</Link>}</article>)}</div></details>)}</div></section>
    <section className={styles.financial} id="contexto-financeiro"><div className={`${styles.wrap} ${styles.split}`}><div><p className={styles.eyebrow}>Dívidas bancárias e cobranças no cartão</p><h2>Juros pesando?<br/><em>Veja se você tem<br/>valores a receber.</em></h2><p className={styles.lead}>Cobrança que você não reconhece? A IA Audita analisa suas faturas e extratos para identificar possíveis valores a recuperar. Se o problema é uma dívida bancária, ajudamos você a entender os encargos e preparar a renegociação.</p><div className={styles.productPaths}><article><h3>Entenda sua dívida. Prepare a renegociação.</h3><p>Envie os extratos desde o início do saldo devedor. A IA Audita identifica juros e encargos, confere a evolução do saldo e compara cenários com referências do Banco Central. Após a análise e a contratação, você recebe um laudo em PDF para negociar com o banco ou cobrador.</p><a className={styles.button} href={`${app}#dividas-bancarias`}>Analisar minha dívida bancária</a></article><article><h3>14 anos de cobranças indevidas Itaú</h3><p>Confira os seguros e serviços cobrados nas suas faturas e extratos de cartões Itaú, Itaucard e parceiros. A IA Audita localiza possíveis cobranças não reconhecidas para você verificar se tem valores a receber. Você confere os lançamentos, e a plataforma organiza datas, valores e documentos para o relatório técnico e a avaliação dos próximos passos.</p><Link className={styles.link} href="/analise-cobrancas-indevidas">Conhecer a análise de cobranças no cartão</Link></article></div><p className={styles.note}>A análise automática de dívidas cobre cheque especial PF/MEI e PJ identificado; outras modalidades exigem metodologia própria. A referência do Banco Central não é um teto legal. As análises dependem dos documentos e não garantem redução ou restituição. Endividamento não significa inadimplência nem comprova cobrança indevida.</p></div><figure className={styles.chart}><figcaption><h3>Tipos de endividamento das famílias</h3><p>Percentual entre famílias endividadas · Agosto de 2026</p></figcaption>{debts.map(([label,value])=><div className={styles.bar} key={label}><div><span>{label}</span><strong>{value.toLocaleString("pt-BR",{minimumFractionDigits:1})}%</strong></div><span className={styles.barTrack} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={label}><span style={{width: `${value}%`}} /></span></div>)}<p className={styles.note}>Fonte: <a href="https://portaldocomercio.org.br/publicacoes_posts/pesquisa-de-endividamento-e-inadimplencia-do-consumidor-peic-agosto-2026/" className={styles.link}>CNC · Peic, agosto de 2026</a>. Seleção dos principais tipos de dívida. Uma família pode ter mais de um tipo de dívida.</p></figure></div></section>
    <section className={`${styles.wrap} ${styles.about} ${styles.split}`} id="sobre"><div><p className={styles.eyebrow}>Sobre a IA Audita</p><h2>Uma plataforma.<br/><em>Diferentes formas<br/>de ajudar.</em></h2></div><div><p className={styles.lead}>Entender documentos não deveria ser um obstáculo para tomar boas decisões.</p><p>Conectamos inteligência artificial, organização documental e análise técnica especializada para transformar informações complexas e dispersas em conhecimento claro, acessível e decisivo.</p><p>De uma negociação imobiliária à conferência de faturas, nosso compromisso é facilitar a leitura, organizar as informações e dar mais clareza aos próximos passos.</p><a className={styles.link} href={`${app}#central-servicos`}>Explore a plataforma IA Audita</a><p className={styles.note}>A análise depende dos documentos e fontes disponíveis. Não garante ausência de riscos, redução de dívidas ou ressarcimento e não substitui orientação profissional quando necessária.</p></div></section>
    <section className={`${styles.wrap} ${styles.qrSection}`} aria-labelledby="qr-title">
      <div>
        <p className={styles.eyebrow}>IA Audita no seu celular</p>
        <h2 id="qr-title">Aponte a câmera.<br/><em>Abra o chat da Audita.</em></h2>
        <p>Escaneie para conversar com a IA ou baixe o QR Code para compartilhar.</p>
        <a className={styles.button} href="/images/qr-code-ia-audita.png" download="qr-code-chat-ia-audita.png">Baixar QR Code (PNG) ↓</a>
      </div>
      <a className={styles.qrCode} href={`${app}chat`}><Image src="/images/qr-code-ia-audita.png" unoptimized width={220} height={220} alt=""/><span>Abrir o chat da IA Audita ↗</span></a>
    </section>
    <footer className={styles.footer}><div className={styles.wrap}><div className={styles.footerBrand}><Image src="/images/audita-oficial-branca.png" width={58} height={44} alt=""/><strong>IA Audita</strong><p>Inteligência para as decisões da vida.</p></div><nav aria-label="Links institucionais"><Link href="/#servicos">Nossas soluções</Link><a href="/images/qr-code-ia-audita.png" download="qr-code-chat-ia-audita.png">Baixar QR Code</a><Link href="/politica-de-privacidade">Privacidade</Link><Link href="/termos-de-uso">Termos de uso</Link></nav></div></footer>
  </main>;
}
