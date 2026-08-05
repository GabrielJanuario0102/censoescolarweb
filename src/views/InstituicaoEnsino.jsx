import { useState, useEffect } from "react";
import {
  Button,
  Col,
  Container,
  Form,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
  Table,
} from "react-bootstrap";
import FormInstituicaoEnsino from "../components/FormInstituicaoEnsino";

let InstituicaoEnsino = () => {
  const URL_BASE = "http://localhost:5000";
  let [instituicoesEnsino, setInstituicoesEnsino] = useState([]);

  const [instituicaoEnsino, setInstituicaoEnsino] = useState({
    id:"",
    no_entidade: "",
    co_entidade: "",
    no_uf: "",
    sg_uf: "",
    co_uf: "",
    no_municipio: "",
    co_municipio: "",
    nu_ano_censo: 0,
    qt_mat_bas: 0,
    qt_mat_inf: 0,
    qt_mat_fund: 0,
    qt_mat_med: 0,
    qt_mat_prof: 0,
    qt_mat_eja: 0,
    qt_mat_esp: 0,
  });

  //modal->

  const [show, setShow] = useState(false);

  let abrirModalEditar = () => {
    setShow(true);
  };

  let abrirModalCadastrar = () => {
    setInstituicaoEnsino({
      id: "",
      no_entidade: "",
      co_entidade: "",
      no_uf: "",
      sg_uf: "",
      co_uf: "",
      no_municipio: "",
      co_municipio: "",
      nu_ano_censo: 0,
      qt_mat_bas: 0,
      qt_mat_inf: 0,
      qt_mat_fund: 0,
      qt_mat_med: 0,
      qt_mat_prof: 0,
      qt_mat_eja: 0,
      qt_mat_esp: 0,
    });
    setShow(true);
  };

  let fecharModal = () => {
    setShow(false);
  };

  useEffect(() => {
    fetch(`${URL_BASE}/instituicoesEnsino`)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setInstituicoesEnsino([...data]);
      })
      .catch((error) => {
        console.log(error);
        return;
      });
  }, []);

  let editarInstituicao = (instituicao) => {
    setInstituicaoEnsino(() => ({ ...instituicao }));
    abrirModalEditar();
  };

  useEffect(() => {
    console.log(instituicaoEnsino);
  }, [instituicaoEnsino]);

  return (
    <Container>
      <Row className="pt-4">
        <Col xs="10" lg="10">
          <Form.Control type="text" placeholder="Busca" />
        </Col>
        <Col xs="2" lg="2" className="d-flex gap-2">
          <Button>Buscar</Button>
          <Button onClick={abrirModalCadastrar}>+</Button>
        </Col>
      </Row>

      <Modal show={show} onHide={fecharModal}>
        <ModalHeader>
          <Modal.Title>Novo Cadastro de Instituição</Modal.Title>
        </ModalHeader>
        <ModalBody>
          <FormInstituicaoEnsino
            instituicaoEnsino={instituicaoEnsino}
            onSucess={fecharModal}
          />
        </ModalBody>
      </Modal>

      <br />
      <Table hover responsive striped bordered>
        <thead>
          <tr>
            <th></th>
            <th>Instituição</th>
            <th>Código INEP</th>
            <th>Nome da UF</th>
            <th>Sigla UF</th>
            <th>Código UF</th>
            <th>Município</th>
            <th>Código Município</th>
            <th>Ano do Censo</th>
            <th>Matrículas Básicas</th>
            <th>Educação Infantil</th>
            <th>Ensino Fundamental</th>
            <th>Ensino Médio</th>
            <th>Ensino Profissional</th>
            <th>EJA</th>
            <th>Educação Especial</th>
          </tr>
        </thead>
        <tbody>
          {instituicoesEnsino.map((instituicao, index) => (
            <tr key={index}>
              <td>
                <Button
                  className="btn-success"
                  onClick={() => {
                    editarInstituicao(instituicao);
                  }}
                >
                  Editar
                </Button>
              </td>
              <td>{instituicao.no_entidade}</td>
              <td>{instituicao.co_entidade}</td>
              <td>{instituicao.no_uf}</td>
              <td>{instituicao.sg_uf}</td>
              <td>{instituicao.co_uf}</td>
              <td>{instituicao.no_municipio}</td>
              <td>{instituicao.co_municipio}</td>
              <td>{instituicao.nu_ano_censo}</td>
              <td>{instituicao.qt_mat_bas}</td>
              <td>{instituicao.qt_mat_inf}</td>
              <td>{instituicao.qt_mat_fund}</td>
              <td>{instituicao.qt_mat_med}</td>
              <td>{instituicao.qt_mat_prof}</td>
              <td>{instituicao.qt_mat_eja}</td>
              <td>{instituicao.qt_mat_esp}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default InstituicaoEnsino;
