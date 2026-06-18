import Name from "./components/Name";
import Idade from "./components/Idade";
import Soma from "./components/Soma";
import CidadePais from "./components/CidadePais";
import Boleano from "./components/Boleano";
import InfosPessoal from "./components/InfosPessoal";
import PrecoProduto from "./components/PrecoProduto";
import Saudacao from "./components/Saudacao";
import Multiplicar from "./components/Multiplicar";
import AnoAtual from "./components/AnoAtual";
import FraseTresVar from "./components/FraseTresVar";
import IdadeAtual from "./components/IdadeAtual";
import NumeroFavorito from "./components/NumeroFavorito";
import Temperatura from "./components/Temperatura";
import Perfil from "./components/Perfil";

function App(){
  return(
    <>
      <Name nome = "Jailson"/>
      <Idade Old = "15 Anos"/>
      <Soma/>
      <CidadePais/>
      <Boleano/>
      <InfosPessoal/>
      <PrecoProduto/>
      <Saudacao/>
      <Multiplicar/>
      <AnoAtual/>
      <FraseTresVar/>
      <IdadeAtual/>
      <NumeroFavorito/>
      <Temperatura/>
      <Perfil/>
    </>
  );
}

export default App;