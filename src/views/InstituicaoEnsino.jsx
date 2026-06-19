import { useState, useEffect } from "react";
import { Button, Container, Form, Table } from "react-bootstrap";

const InstituicaoEnsino = () => {
  let [instituicoesEnsino, setInstituicoesEnsino] = useState([]);

  let [nome, setNome] = useState("");

  useEffect(() => {
    async function carregarDadosNoLocalStorage() {
      const dadosSalvos = localStorage.getItem("instituicoesEnsino");

      if (dadosSalvos) {
        setInstituicoesEnsino(JSON.parse(dadosSalvos));
        return;
      }

      const response = await fetch("escolasPB.json");
      const dados = await response.json();

      localStorage.setItem("instituicoesEnsino", JSON.stringify(dados));

      setInstituicoesEnsino(dados);
    }

    carregarDadosNoLocalStorage();
  }, []);

  return (
    <Container>
      <Form>
        <Form.Group>
          <Form.Label>Nome</Form.Label>
          <Form.Control
            type="text"
            value={nome}
            onChange={(event) => {
              setNome(event.target.value);
            }}
          />
        </Form.Group>
        <Button type="submit">Enviar</Button>
      </Form>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Instituição</th>
            <th>Código INEP</th>
            <th>Município</th>
            <th>UF</th>
            <th>Matrículas</th>
          </tr>
        </thead>
        <tbody>
          {instituicoesEnsino.map((instituicao) => (
            <tr key={instituicao.co_entidade}>
              <td>{instituicao.no_entidade}</td>
              <td>{instituicao.co_entidade}</td>
              <td>{instituicao.no_municipio}</td>
              <td>{instituicao.sg_uf}</td>
              <td>{instituicao.qt_mat_bas}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default InstituicaoEnsino;
