import { Col, Container, Row } from "react-bootstrap";
import Carrossel from "../components/Carrossel";
import CardTop3 from "../components/CardTop3";
import "./Home.css";

const Home = () => {
  let itens = [
    {
      imgSrc:
        "https://media.istockphoto.com/id/2199077254/pt/foto/education-laughing-and-walking-with-student-friends-outdoor-together-for-learning-or-study-at.webp?a=1&b=1&s=612x612&w=0&k=20&c=kKADHLIpnzNpJIR0RusfDVeBrBizXxjr0REn2MlpdWs=",
      legenda: "Estudantes.",
      titulo: "Estudo no IFPB desde cedo!",
      descricao: "Aluno estudando no IFPB e adorando aulas de Algoritmos.",
    },
    {
      imgSrc:
        "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1170&auto=format&fit=crop",
      legenda: "Sala de aula.",
      titulo: "Estude enquanto pode.",
      descricao: "Turma com boa saúde.",
    },
  ];

  return (
    <Container>
      <Carrossel itensCarrossel={itens} />

      <div className="my-5"></div>

      <h2 className="text-center mb-4">Top 3 com mais matrículas</h2>

      <Row className="justify-content-center">
        <Col>
          <CardTop3 />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
