import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

function Profil() {
    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={10} lg={8}>
                    <Card className="shadow-sm border-0">
                        <Card.Body>
                            <Card.Title className="mb-3 fs-3 fw-bold">
                                PT. BALANTA BUDI PRIMA
                            </Card.Title>
                            <Card.Text className="text-muted" style={{ lineHeight: '1.8' }}>
                                PT. BALANTA BUDI PRIMA, founded in 1990 is a national company that initially
                                operated in the engineering field. It rendered service as provider of heavy
                                equipment and maintenance for variety of clients ranging from national to
                                multi-national enterprise that operate in oil, gas and mining industries.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Profil;
