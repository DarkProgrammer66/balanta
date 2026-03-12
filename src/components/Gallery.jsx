import { Container, Row, Col, Card } from "react-bootstrap";

const images = [
  { id: 1, src: "/images/housekeeping.jpeg", size: 6 },
  { id: 2, src: "/images/pelatihan 3.jpeg", size: 3 },
  { id: 3, src: "/images/pelatihan 2.jpeg", size: 3 },
  { id: 4, src: "/images/pelatihan 4.jpeg", size: 4 },
  { id: 5, src: "/images/kaos merah.jpeg", size: 4 },
  { id: 6, src: "/images/kaos putih.jpeg", size: 4 },
  { id: 7, src: "/images/pelatihan 6.jpeg", size: 3 },
  { id: 8, src: "/images/pelatihan 5.jpeg", size: 4 },
  { id: 8, src: "/images/pelatihan 1.jpeg", size: 5 },
];

function Gallery() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Gallery</h2>

      <Row className="g-4">
        {images.map((img) => (
          <Col md={img.size} key={img.id}>
            <Card className="border-0 shadow-sm">
              <Card.Img
                variant="top"
                src={img.src}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Gallery;
