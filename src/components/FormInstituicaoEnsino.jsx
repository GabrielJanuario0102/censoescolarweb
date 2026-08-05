import { useEffect } from "react";
import { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";

const FormInstituicaoEnsino = ({ instituicaoEnsino, onSucess }) => {
  const URL_BASE = "http://localhost:5000";

  const [formData, setFormData] = useState({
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

  let [estados, setEstados] = useState([]);

  let [municipios, setMunicipios] = useState([]);

  useEffect(() => {
    if (instituicaoEnsino) {
      setFormData({ ...instituicaoEnsino });
    }
  }, [instituicaoEnsino]);

  useEffect(() => {
    const carregarEstados = async () => {
      await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          data.sort((a, b) => a.id - b.id);
          setEstados([...data]);
        })
        .catch((error) => {
          console.log(error);
          return;
        });
    };
    carregarEstados();
  }, []);

  useEffect(() => {
    const carregarMunicipiosUF = async () => {
      await fetch(
        `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${formData.co_uf}/municipios`,
      )
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          setMunicipios([...data]);
        })
        .catch((error) => console.log(error));
    };
    carregarMunicipiosUF();
  }, [formData.co_uf]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleUFChange = (event) => {
    if (!event.target.value) {
      setFormData((prevForm) => ({
        ...prevForm,
        ["co_uf"]: "",
        ["sg_uf"]: "",
        ["no_uf"]: "",
      }));
      setMunicipios([]);
      return;
    }

    const codigoUF = Number(event.target.value);

    const { sigla, nome } = estados.find((estado) => estado.id === codigoUF);
    setFormData((prevForm) => ({
      ...prevForm,
      ["co_uf"]: codigoUF,
      ["sg_uf"]: sigla,
      ["no_uf"]: nome,
    }));
  };

  const handleMunicipioChange = (event) => {
    if (!event.target.value) {
      setFormData((prevForm) => ({
        ...prevForm,
        ["co_municipio"]: "",
        ["no_municipio"]: "",
      }));
      return;
    }

    const nomeMunicipio = event.target.value;

    const { id } = municipios.find(
      (municipio) => municipio.nome === nomeMunicipio,
    );
    setFormData((prevForm) => ({
      ...prevForm,
      ["co_municipio"]: id,
      ["no_municipio"]: nomeMunicipio,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const metodo = formData.id ? "PUT" : "POST";
    const url = formData.id
      ? `${URL_BASE}/instituicoesEnsino/${formData.id}`
      : `${URL_BASE}/instituicoesEnsino`;

    try {
      await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      onSucess();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group>
        <Form.Label>Nome da Instituição</Form.Label>
        <Form.Control
          name="no_entidade"
          value={formData.no_entidade}
          onChange={handleChange}
        />

        <Form.Label>Código INEP</Form.Label>
        <Form.Control
          name="co_entidade"
          value={formData.co_entidade}
          onChange={handleChange}
        />

        <Form.Label>UF</Form.Label>
        <Form.Select
          name="co_uf"
          value={formData.co_uf}
          onChange={handleUFChange}
        >
          <option value="">Selecione uma UF</option>
          {estados.map((estado) => {
            return (
              <option key={estado.id} value={estado.id}>
                {estado.id}
              </option>
            );
          })}
        </Form.Select>

        <Row>
          <Col md={10}>
            <Form.Label>Nome da UF</Form.Label>
            <Form.Control name="no_uf" value={formData.no_uf} readOnly />
          </Col>

          <Col md={2}>
            <Form.Label>Sigla UF</Form.Label>
            <Form.Control name="sg_uf" value={formData.sg_uf} readOnly />
          </Col>
        </Row>

        <Form.Label>Município</Form.Label>
        <Form.Select
          name="no_municipio"
          value={formData.no_municipio}
          onChange={handleMunicipioChange}
        >
          <option value={""}>Selecione um Município</option>
          {municipios.map((municipio) => {
            return (
              <option value={municipio.nome} key={municipio.id}>
                {municipio.nome}
              </option>
            );
          })}
        </Form.Select>

        <Form.Label>Cód. Município</Form.Label>
        <Form.Control
          name="co_municipio"
          type="number"
          value={formData.co_municipio}
          readOnly
        />

        <Form.Label>Ano do Censo</Form.Label>
        <Form.Control
          name="nu_ano_censo"
          type="number"
          value={formData.nu_ano_censo}
          onChange={handleChange}
        />

        <Form.Label>Matrículas Básicas</Form.Label>
        <Form.Control
          name="qt_mat_bas"
          type="number"
          value={formData.qt_mat_bas}
          onChange={handleChange}
        />

        <Form.Label>Educação Infantil</Form.Label>
        <Form.Control
          name="qt_mat_inf"
          type="number"
          value={formData.qt_mat_inf}
          onChange={handleChange}
        />

        <Form.Label>Ensino Fundamental</Form.Label>
        <Form.Control
          name="qt_mat_fund"
          type="number"
          value={formData.qt_mat_fund}
          onChange={handleChange}
        />

        <Form.Label>Ensino Médio</Form.Label>
        <Form.Control
          name="qt_mat_med"
          type="number"
          value={formData.qt_mat_med}
          onChange={handleChange}
        />

        <Form.Label>Ensino Profissional</Form.Label>
        <Form.Control
          name="qt_mat_prof"
          type="number"
          value={formData.qt_mat_prof}
          onChange={handleChange}
        />

        <Form.Label>EJA</Form.Label>
        <Form.Control
          name="qt_mat_eja"
          type="number"
          value={formData.qt_mat_eja}
          onChange={handleChange}
        />

        <Form.Label>Educação Especial</Form.Label>
        <Form.Control
          name="qt_mat_esp"
          type="number"
          value={formData.qt_mat_esp}
          onChange={handleChange}
        />
      </Form.Group>

      <Button type="submit">Enviar</Button>
    </Form>
  );
};

export default FormInstituicaoEnsino;
