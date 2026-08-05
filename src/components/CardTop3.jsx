import { useState, useEffect } from "react";
import { Card, Col, Row } from "react-bootstrap";

function CardTop3() {
  const [instituicoesEnsino, setInstituicoesEnsino] = useState([]);
  const URL_BASE = "http://localhost:5000";

  useEffect(() => {
    fetch(`${URL_BASE}/instituicoesEnsino`)
      .then((data) => {
        return data.json();
      })
      .then((data) => {
        setInstituicoesEnsino([...data]);
      })
      .catch((error) => {
        console.log(error);
        return;
      });
  }, []);

  const top3 = instituicoesEnsino.slice(0, 3);

  return (
    <>
      <Row>
        {top3.map((atual, i) => (
          <Col key={i}>
            <Card style={{ width: "18rem", marginBottom: "1rem" }}>
              <Card.Body>
                <Card.Title>{atual.no_entidade}</Card.Title>
                <p>
                  {atual.no_municipio} - {atual.sg_uf}
                </p>
                <p>Matrículas: {atual.qt_mat_bas}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default CardTop3;
