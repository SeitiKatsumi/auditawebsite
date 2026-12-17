"use client";

import { useState } from "react";
import s from "./page.module.css";

const fiscal = "Receita Federal e PGFN";
const companies = ["Vínculos societários", "Protestos", "Justiça do Trabalho", "Justiça cível", "Falências", "Processos detalhados"];
const analyses = [
  { id: "analise-de-fornecedores", market: "Compras e contratos", name: "Fornecedores e prestadores", price: 199,
    use: "Antes de contratar, confira a regularidade da empresa e identifique pendências que merecem esclarecimento.",
    sources: ["Fisco estadual", "Justiça do Trabalho", "FGTS", "Protestos", "Cadin", "Falências"] },
  { id: "analise-de-parceiros", market: "Compras e contratos", name: "Parceiros comerciais", price: 199,
    use: "Entenda com quem você vai negociar e quais outras empresas podem estar ligadas ao parceiro.",
    sources: ["Vínculos societários", "Protestos", "Processos agrupados", "Justiça cível federal"] },
  { id: "reavaliacao-de-parceiros", market: "Compras e contratos", name: "Reavaliação de parceiros", price: 199,
    use: "Ao renovar um contrato, consulte novamente a situação fiscal, trabalhista e judicial do parceiro.",
    sources: ["Devedores da PGFN", "Cadin", "Justiça do Trabalho", "Processos agrupados"] },
  { id: "documentos-para-licitacoes", market: "Compras e contratos", name: "Licitações", price: 199,
    use: "Reúna documentos para a habilitação da sua empresa e confira o que falta em relação ao edital.",
    sources: ["Fisco estadual e municipal", "Cadin", "Justiça do Trabalho", "FGTS", "Falências"] },
  { id: "analise-vendedor", market: "Imóveis", name: "Vendedor de imóvel", price: 249,
    use: "Antes de comprar um imóvel, confira a situação do vendedor. A análise da matrícula do imóvel é uma etapa separada.",
    sources: ["Fisco estadual e municipal", "Justiça do Trabalho", "Protestos", "Vínculos societários", "Justiça cível", "Processos detalhados"] },
  { id: "analise-para-locacao", market: "Imóveis", name: "Locação", price: 179,
    use: "Confira os documentos de quem participa da locação. Esta análise não consulta a pontuação de crédito nem antecedentes criminais.",
    sources: ["Justiça cível estadual", "Justiça cível federal"] },
  { id: "analise-de-socios", market: "Sociedades e aquisições", name: "Futuros sócios", price: 249,
    use: "Conheça os vínculos empresariais e as pendências de um futuro sócio antes de formalizar a sociedade.",
    sources: companies },
  { id: "analise-compra-de-empresa", market: "Sociedades e aquisições", name: "Compra de empresa", price: 249,
    use: "Faça uma avaliação preliminar dos passivos da empresa para orientar a revisão contábil e jurídica da compra.",
    sources: [...companies, "Fisco estadual e municipal", "Cadin", "FGTS", "Tribunais Regionais do Trabalho"] },
  { id: "diagnostico-cpf-cnpj", market: "Cadastro próprio", name: "Diagnóstico de CPF ou CNPJ", price: 179,
    use: "Verifique o seu CPF ou CNPJ e organize as pendências que precisam de atenção antes de apresentar seus documentos.",
    sources: ["Devedores da PGFN", "Fisco estadual", "Cadin", "Protestos", "Processos agrupados"] },
];

const markets = Array.from(new Set(analyses.map(a => a.market)));
const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const packs = [{ count: 50, unit: 119 }, { count: 100, unit: 99 }];

export default function Offers() {
  const [selected, select] = useState(analyses[0]);
  const base = "https://app.auditainteligente.com.br/";
  return <div className={s.workbench}>
    <fieldset className={s.picker}>
      <legend>Escolha a finalidade</legend>
      {markets.map(market => <div key={market}>
        <p>{market}</p>
        {analyses.filter(a => a.market === market).map(a =>
          <label key={a.id}>
            <input type="radio" name="analysis" value={a.id} checked={selected === a} onChange={() => select(a)} />
            {a.name}
          </label>)}
      </div>)}
    </fieldset>
    <label className={s.compact}>Escolha a finalidade
      <select value={selected.id} onChange={e => select(analyses.find(a => a.id === e.target.value)!)}>
        {markets.map(market => <optgroup key={market} label={market}>
          {analyses.filter(a => a.market === market).map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </optgroup>)}
      </select>
    </label>
    <section className={s.detail} aria-labelledby="analysis-title">
      <div aria-live="polite">
        <h2 id="analysis-title">{selected.name}</h2>
        <p>{selected.use}</p>
        <h3>Fontes previstas</h3>
        <ul className={s.sources}>{[fiscal, ...selected.sources].map(source => <li key={source}>{source}</li>)}</ul>
        <div className={s.single}>
          <div>
            <h3>Análise avulsa</h3>
            <strong>{real.format(selected.price)}</strong>
            <p>{real.format(selected.price * .7)} com assinatura ativa da IA Audita</p>
          </div>
          <a className={s.action} href={`${base}#${selected.id}`}>Iniciar análise <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <p className={s.note}>Cada análise cobre um CPF ou CNPJ em um estado e inclui o relatório com IA. No avulso, só há acréscimo de R$ 39,00 por estado adicional que inclua novas fontes. O desconto de 30% para assinantes também vale sobre esse acréscimo.</p>
      <h3 className={s.business}>Pacotes para empresas</h3>
      <p>Combine as nove modalidades na mesma conta. Comece com a análise selecionada e use o saldo nas próximas consultas.</p>
      <div className={s.packs}>
        {packs.map(({ count, unit }) => <article key={count}>
          <h4>{count} análises</h4>
          <strong>{real.format(unit)} <small>por análise</small></strong>
          <p>{real.format(count * unit)} à vista</p>
          <a href={`${base}?pacote=${count}#${selected.id}`}>Escolher {count} análises <span aria-hidden="true">→</span></a>
        </article>)}
      </div>
      <p className={s.note}>O pacote é comprado com a primeira análise. Cada unidade cobre um CPF ou CNPJ em um estado. O desconto de assinante não se aplica aos pacotes.</p>
    </section>
  </div>;
}
