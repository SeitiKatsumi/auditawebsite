import type { Metadata } from "next";
import Link from "next/link";
import s from "../emissao-processos-judiciais/page.module.css";
import c from "./page.module.css";
import catalog from "../../../content/certificate-catalog.json";
const nationalUrl = "https://app.auditainteligente.com.br/#certidao-nacional";
const appUrl = "https://app.auditainteligente.com.br/#emissao-certidoes";

export const metadata: Metadata = {
  title: "Emissão de certidões e análise documental com IA",
  description: "Conheça o catálogo de certidões da IA Audita. Certidões judiciais estaduais e regularidade fiscal, organizadas por tema, com acesso direto ao app.",
  alternates: { canonical: "https://auditainteligente.com.br/servicos/emissao-de-certidoes" },
};

const faq = [
  ["Como solicitar uma certidão?", "Use o botão do catálogo para acessar a emissão no app. Lá você informa o titular, seleciona os estados e confere a disponibilidade e as condições antes de confirmar."],
  ["Quais dados preciso informar?", "Os dados variam conforme a certidão e o órgão emissor. Tenha em mãos a identificação da pessoa ou empresa e confira os campos solicitados na plataforma. Para documentos imobiliários, podem ser necessários a matrícula e o cartório responsável."],
  ["A IA Audita é o órgão emissor?", "Não. A IA Audita reúne o acesso aos serviços e apoia a organização e a leitura dos documentos. A emissão oficial e as informações certificadas pertencem ao órgão ou cartório responsável."],
  ["Todas as certidões têm cobertura nacional?", "A abrangência depende de cada fonte. O catálogo nesta página identifica os estados atendidos em cada opção. Confira a localidade e o tipo de documento antes de solicitar."],
  ["O que a análise por IA acrescenta?", "A análise documental ajuda a destacar apontamentos, divergências e informações que merecem conferência. Ela não garante ausência de riscos nem substitui a verificação de autenticidade na fonte ou a avaliação profissional do caso."],
];

export default function CertidoesPage() {
  return <main className={s.page}>
    <section className={s.hero}><div className={`${s.wrap} ${s.heroGrid}`}>
      <div><p className={s.kicker}>IA Audita · Emissão de certidões</p>
        <h1>As certidões certas.<br/><em>Mais clareza antes de decidir.</em></h1>
        <p className={s.lead}>Consulte processos judiciais em âmbito nacional ou solicite certidões diversas por CPF e CNPJ. Escolha o caminho adequado à sua necessidade.</p>
        <p>Consulte as opções por tema e localidade. Da distribuição judicial à regularidade fiscal, encontre o documento adequado à sua necessidade.</p>
        <div className={s.actions}><a href="#catalogo">Ver o catálogo de certidões ↓</a><Link href="/analises-e-certidoes">Comparar análises e pacotes →</Link></div>
        <p className={s.note}>Disponibilidade, dados exigidos e prazo de emissão dependem da fonte consultada. Confira as condições na plataforma.</p>
      </div>
      <div className={c.entryOptions} aria-label="Escolha o serviço">
        <article><p className={s.kicker}>Consulta nacional de processos</p><h2>Certidão Nacional dos processos judiciais em todos Tribunais do Brasil por CPF e CNPJ</h2><p>Pesquise processos vinculados a uma pessoa ou empresa e escolha entre a visão agrupada e a consulta detalhada dos registros disponíveis.</p><a className={s.button} href={nationalUrl}>Consultar processos nacionais ↗</a></article>
        <article><p className={s.kicker}>Emissão de certidões diversas</p><h2>Certidões por CPF e CNPJ</h2><p>Selecione as certidões disponíveis por tema e localidade e obtenha os documentos emitidos, com opção de análise pela IA Audita.</p><p className={c.entryNote}>A emissão e a abrangência dependem do órgão e da fonte selecionada. Após a coleta, assinantes IA podem solicitar a análise dos documentos.</p><a className={s.button} href={appUrl}>Emitir certidões diversas ↗</a></article>
      </div>
    </div></section>

    <section className={s.section} id="catalogo"><div className={s.wrap}>
      <p className={s.kicker}>Catálogo de certidões e consultas</p><h2>Escolha o documento.<br/><em>Continue no app.</em></h2>
      <p className={s.intro}>Explore as opções por tema. Abra uma categoria para conferir os documentos e acesse o app para solicitar.</p>
      <p className={s.note}>As opções variam entre CPF e CNPJ e conforme a localidade. Consultas de dados e comprovantes estão identificados e não equivalem a certidões oficiais. Confirme a disponibilidade atual no app.</p>
      <div className={c.catalog}>{catalog.map((group,index)=><details className={c.catalogGroup} key={group.name} id={`certidoes-${index}`}>
        <summary><span>{group.name}</span><small>{group.items.length}</small></summary>
        <ul>{group.items.map(item=><li key={item.name}><strong>{item.name}</strong><small>{item.detail}</small></li>)}</ul>
      </details>)}</div>
      <div className={c.catalogAction}><a className={s.button} href={appUrl}>Emitir certidões no app ↗</a></div>
    </div></section>

    <section className={s.section + ' ' + s.tint} id="analise"><div className={s.wrap}>
      <p className={s.kicker}>Da solicitação à análise</p><h2>Documentos oficiais.<br/><em>Informações para decidir.</em></h2>
      <div className={c.steps}>{[
        ["01", "Solicite no app", "Informe o titular, escolha as certidões e selecione as localidades necessárias."],
        ["02", "Receba da fonte", "O órgão responsável emite a certidão conforme seus registros, requisitos e disponibilidade."],
        ["03", "Analise com IA", "Após a coleta, assinantes IA podem solicitar a leitura dos documentos e organizar os pontos de atenção."],
      ].map(([number,title,text])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className={c.analysisIntro}><h3>Análise de passivos para CPF e CNPJ</h3><p>Mais do que identificar uma ocorrência, entenda as informações disponíveis sobre o processo. A profundidade da análise depende do conteúdo das certidões e das peças fornecidas.</p></div>
      <div className={c.insights}>{[
        ["Fase e contexto do processo", "Organize as partes, a natureza da ação e a fase registrada nos documentos, como conhecimento, execução ou recurso."],
        ["Valores e exposição financeira", "Diferencie o valor da causa dos valores de condenação, bloqueio ou penhora, quando essas informações constarem nos autos."],
        ["Vínculos e divergências", "Compare nomes, CPF ou CNPJ e a participação da pessoa ou empresa nos documentos para destacar divergências que precisam de conferência."],
        ["Resumo dos pontos de atenção", "Reúna ocorrências, fontes e lacunas em uma leitura organizada para apoiar a revisão documental e o próximo passo."],
      ].map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className={c.context}><details><summary>Cobertura por ramo e localidade</summary><p>O catálogo reúne opções da Justiça Estadual, da Justiça Federal e da Justiça do Trabalho, além de consultas fiscais, de protestos e de crédito. A disponibilidade varia por CPF ou CNPJ, tribunal, estado e município; confira as opções atuais no app.</p><p>Uma consulta não cobre automaticamente todos os tribunais, comarcas ou tipos de ação. A abrangência e as ressalvas de cada documento orientam sua leitura.</p></details>
      <details><summary>Em quais decisões os documentos ajudam?</summary><p>Organização documental para negociações imobiliárias, avaliação de fornecedores, contratação de parceiros, operações de crédito e análise de empresas. Escolha as fontes de acordo com a pessoa, a empresa e a finalidade da consulta.</p></details>
      <details><summary>Origem, autenticidade e atualização</summary><p>A certidão oficial é emitida pelo órgão responsável. Confira a data, o titular, a abrangência e o código de validação, quando disponível. Consultas de dados e comprovantes são identificados separadamente no catálogo.</p><p>A análise retrata os documentos consultados: não garante ausência de passivos, resultado judicial nem monitoramento contínuo. Novas ocorrências exigem nova consulta.</p></details></div>
    </div></section>

    <section className={`${s.section} ${s.tint}`}><div className={s.wrap}><p className={s.kicker}>Perguntas frequentes</p><h2>Antes da emissão,<br/><em>confira os detalhes.</em></h2><div className={s.faq}>{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <section className={s.closing}><div className={s.wrap}><p className={s.kicker}>Emissão de certidões · IA Audita</p><h2>Seu próximo passo começa<br/><em>com a informação certa.</em></h2><p>Escolha entre a consulta nacional de processos e a emissão de certidões diversas.</p><div className={c.closingActions}><a className={s.button} href={nationalUrl}>Consultar processos nacionais ↗</a><a className={s.button} href={appUrl}>Emitir certidões diversas ↗</a><Link href="/central-de-servicos">Ver todos os serviços →</Link></div></div></section>
  </main>;
}
