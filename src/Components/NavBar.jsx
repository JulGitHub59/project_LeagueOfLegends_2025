import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Image from 'react-bootstrap/Image';
import { useNavigate } from 'react-router-dom';


function NavBar() {
    const navigate = useNavigate();
    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand href="#home"><Image src='src/assets/League-of-Legends-Embleme.png' /></Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link onClick={() => { navigate('/') }}>Home</Nav.Link>
                        <Nav.Link onClick={() => { navigate('/champions') }}>Champions</Nav.Link>
                        <Nav.Link onClick={() => { navigate('/realms') }}>Realms</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>

        </>
    );
}

export default NavBar;