import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import {ListGroup} from "react-bootstrap";

function Training() {
    return (
        <Card className="text-center">
            <Card.Body>
                <Card.Title>Training Centre</Card.Title>
                <Card.Text className={"text-start"}>PT. BALANTA BUDI PRIMA has proven its commitment to provide Indonesian workforce with wide opportunity work overseas. Many of them have found their employment in Hong Kong, Taiwan, Middles East and Singapore.
                    <br/>
                    <br/>
                    As we are committed to prevent our clients and user from disappointment of getting unqualified personnel, we are continually improving the skills of the Indonesian workers by giving on the job training to meet the requirements of our overseas users.  To keep our commitment in supplying good quality skilled labor force, we consistently provide good on the job training to candidates who will be placed overseas
                    <br/>
                    <br/>
                    To ensure the smooth running, PT. BALANTA BUDI PRIMA
                    is equipped with modern facilities, including :
                    <ListGroup as="ol" numbered>
                        <ListGroup.Item as="li">Main Office Building</ListGroup.Item>
                        <ListGroup.Item as="li">Hall</ListGroup.Item>
                        <ListGroup.Item as="li">Meeting Room</ListGroup.Item>
                        <ListGroup.Item as="li">Training Centers: Tutorial Classroom, Computer Lab, Language Lab and Nursing Lab</ListGroup.Item>
                        <ListGroup.Item as="li">Dormitory.</ListGroup.Item>
                    </ListGroup>

                </Card.Text>
                <Button variant="primary">Go somewhere</Button>
            </Card.Body>
        </Card>
    );
}

export default Training;