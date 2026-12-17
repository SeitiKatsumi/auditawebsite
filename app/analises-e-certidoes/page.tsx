import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import c from "../central-de-servicos/page.module.css";
import s from "./page.module.css";
import Offers from "./Offers";

const title = "Análises e certidões de CPF e CNPJ";
const description = "Veja as fontes e os preços de nove análises documentais, da compra de imóveis à contratação de fornecedores. Compare o avulso com pacotes de 50 e 100 análises.";
const url = "https://auditainteligente.com.br/analises-e-certidoes";
const image = "/images/services/analise-compra-de-empresa-hero.webp";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: [image] },
};

export default function Analyses() {
  return <main className={c.page}>
    <section className={`${c.hero} ${s.hero}`}>
      <Image src={image} alt="" fill priority sizes="100vw" className={c.heroImage} />
      <div className={`${c.wrap} ${c.heroContent}`}>
        <p className={c.kicker}>Análises e certidões</p>
        <h1>Quem está do outro<br/><em>lado do contrato?</em></h1>
        <p className={c.lead}>Consulte um CPF ou CNPJ antes de comprar, alugar ou fechar uma parceria. Compare a análise avulsa com os pacotes de 50 e 100 análises.</p>
        <div className={s.jump}>
          <a className={s.action} href="#analises">Comparar análises <span aria-hidden="true">↓</span></a>
          <a href="#certidoes">Só preciso de uma certidão</a>
        </div>
      </div>
    </section>
    <section id="analises" className={`${c.wrap} ${s.compare}`} aria-labelledby="price-heading">
      <p className={c.kicker}>Para você ou sua empresa</p>
      <h2 id="price-heading">Uma consulta ou um pacote?</h2>
      <p>Escolha uma das nove situações para ver as fontes consultadas, o preço avulso e as opções por volume.</p>
      <Offers />
      <p className={s.caveat}>As fontes variam conforme o tipo de documento, o estado e a disponibilidade de cada órgão. Confira a cobertura no aplicativo antes de pagar. O relatório ajuda na revisão dos documentos e não garante ausência de riscos.</p>
    </section>
    <section id="certidoes" className={`${c.wrap} ${s.separate}`} aria-labelledby="certificate-heading">
      <div>
        <p className={c.kicker}>Emissão avulsa</p>
        <h2 id="certificate-heading">Precisa só da certidão?</h2>
        <p>Escolha o documento e a região no aplicativo. O preço depende das fontes selecionadas. A emissão avulsa é cobrada separadamente e não consome o saldo do pacote de análises.</p>
      </div>
      <div>
        <a href="https://app.auditainteligente.com.br/#emissao-certidoes" className={s.action}>Consultar certidões <span aria-hidden="true">→</span></a>
        <Link href="/servicos/emissao-de-certidoes">Ver tipos de certidão</Link>
      </div>
    </section>
    <footer className={c.footer}><div className={c.wrap}>
      <Link href="/">IA Audita</Link>
      <p>Inteligência para as decisões da vida.</p>
      <nav aria-label="Links institucionais"><Link href="/central-de-servicos">Serviços</Link><Link href="/politica-de-privacidade">Privacidade</Link><Link href="/termos-de-uso">Termos</Link></nav>
    </div></footer>
  </main>;
}
