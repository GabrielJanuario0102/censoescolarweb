import { useState, useEffect } from "react";
import { Card, Col, Row } from "react-bootstrap";

function CardTop3() {
  const [instituicoesEnsino, setInstituicoesEnsino] = useState([]);

  useEffect(() => {
    async function carregarDadosNoLocalStorage() {
      const dadosSalvos = localStorage.getItem("instituicoesEnsino");

      if (dadosSalvos) {
        setInstituicoesEnsino(JSON.parse(dadosSalvos));
        return;
      }

      const response = await fetch("/escolasPB.json");
      const dados = await response.json();

      localStorage.setItem("instituicoesEnsino", JSON.stringify(dados));

      setInstituicoesEnsino(dados);
    }

    carregarDadosNoLocalStorage();
  }, []);

  const top3 = instituicoesEnsino.slice(0, 3);

  return (
    <>
      <Row>
        {top3.map((atual) => (
          <Col>
            <Card
              key={atual.co_entidade}
              style={{ width: "18rem", marginBottom: "1rem" }}
            >
              <Card.Body>
                <Card.Title>{atual.no_entidade}</Card.Title>
                <Card.Text>
                  <Row>
                    {atual.no_municipio} - {atual.sg_uf}
                  </Row>
                  <Row>matriculas: {atual.qt_mat_bas}</Row>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default CardTop3;
