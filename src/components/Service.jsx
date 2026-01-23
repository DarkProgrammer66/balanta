import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import {Button, ListGroup} from "react-bootstrap";

export default function Servis() {
    return (
        <>
            <Card>
                <Card.Header className="text-center">SERVICES OFFERED</Card.Header>
                <Card.Body>
                    <Card.Title>ENGINEERING</Card.Title>
                    <Card.Text>
                        The Balanta Budi Prima PT offers services with the following scope of works :
                        <ListGroup as="ol" numbered>
                            <ListGroup.Item as="li">Fabrication and Construction</ListGroup.Item>
                            <ListGroup.Item as="li">Offshore Maintenance Service</ListGroup.Item>
                            <ListGroup.Item as="li">Installation of Turbine Generator</ListGroup.Item>
                        </ListGroup>
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                </Card.Body>
            </Card>
            <br/>
            <Card className={"text-end"}>
                <Card.Body>
                    <Card.Title>NURSING DIVISION</Card.Title>
                    <Card.Text>
                        As the employment of nurses require more complicated management than the other occupation,
                        PT. BALANTA BUDI PRIMA has established the NURSING DIVISION to manage maters related to recruiting, education and training. For this purpose the Nursing division in cooperation with private and government educations institutions, prepare  a sufficient education and trainings for nurses workforce. The excellent Hospitals, Nursing Academy, nursing homes in Indonesia support us with the job training and certification for nurses so that the Indonesian nurses meet with the requirements before the user overseas employ them.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                </Card.Body>
            </Card>
            <br/>
            <Card>
                <Card.Body>
                    <Card.Title>MANPOWER SERVICE</Card.Title>
                    <Card.Text>
                        We are now ready to supply workers for different field such as:
                        <ListGroup as="ol" numbered>
                            <ListGroup.Item as="li">House Maids</ListGroup.Item>
                            <ListGroup.Item as="li">Plantation Workers</ListGroup.Item>
                            <ListGroup.Item as="li">Hotel and Restaurant Workers</ListGroup.Item>
                        </ListGroup>
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                </Card.Body>
            </Card>

        </>
    );
}