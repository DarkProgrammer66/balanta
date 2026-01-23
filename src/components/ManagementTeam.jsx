import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Container from "react-bootstrap/Container";

function Manage() {
    return (
        <Container>
            <Card className="text-center">
                <Card.Body>
                    <Card.Title className="fs-2 fw-bold">THE MANAGEMENT TEAM</Card.Title>
                </Card.Body>
            </Card>
        <CardGroup>
            <Card>
                <Card.Img variant="top"
                          src="/images/foto_rosta.jpg"
                          className="img-fluid"
                          style={{ height: '280px', objectFit: 'cover' }} />
                <Card.Body>
                    <Card.Title>The Main Commissioner</Card.Title>
                    <Card.Text>
                        Rosta Riama Risma, SS, MM
                    </Card.Text>
                </Card.Body>
            </Card>
            <Card>
                <Card.Img variant="top" src="/images/foto_ariyana.jpg"
                          className="img-fluid"
                          style={{ height: '280px', objectFit: 'cover' }}/>
                <Card.Body>
                    <Card.Title>President Director</Card.Title>
                    <Card.Text>
                        Ariyana, BA
                    </Card.Text>
                </Card.Body>
            </Card>
            <Card>
                <Card.Img variant="top" src="/images/foto_bob.jpg"
                          className="img-fluid"
                          style={{ height: '280px', objectFit: 'cover', objectPosition: 'center top'}}/>
                <Card.Body>
                    <Card.Title>Operational Director</Card.Title>
                    <Card.Text>
                        Ir. Bob Lahiradja
                    </Card.Text>
                </Card.Body>
            </Card>
        </CardGroup>
        </Container>
    );
}

export default Manage;