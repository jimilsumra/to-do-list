import React from 'react'
import {useState} from 'react'
import {Container,Row, Col, Badge, Button} from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal';

import { Form, FloatingLabel } from 'react-bootstrap';

import 'datatables.net-dt/css/datatables.datatables.css';
import $ from 'jquery';
import 'datatables.net-dt';
import { Prev } from 'react-bootstrap/esm/PageItem';

const TodoList = () => {

    const [status, setStatus] = useState(false); //not deleted


    /**Add User Modal settings */
    const [addUserShow, setAddUserModal] = useState(false);
    const addUserModalShow = () => setAddUserModal(true);
    const addUserModalClose = () => setAddUserModal(false);

    /**Edit User Modal Settings */
    const [editUserShow, setEditUserModal] = useState(false);
    const editUserModalShow = () => setEditUserModal(true);
    const editUserModalClose = () => setEditUserModal(false);


    const [addUserForm, setAddUserForm] = useState({
        id: '',
        name: '',
        role: ''
    });
    const [userList, setUserList] = useState([]); //this list used to loop through table rows using map()
    const [userEdit, setUserEdit] = useState({id: '',name: '',role: ''})
    

    const handleChange = (e) => {
        const {name, value} = e.target;
        setAddUserForm(prev => ({...prev, [name]: value}));

    }


    const addUser = () => {        
        
        localStorage.setItem(addUserForm.id, JSON.stringify(addUserForm));

        alert('user Saved');
        setUserList(prev => [...prev,addUserForm]);
        setAddUserModal(false); //close the modal box....
    }

    const openEditUser = (id) => {
        const data = JSON.parse(localStorage.getItem(id));
        if(data) {
            setUserEdit(data);
            setEditUserModal(true);
        }
    };

    const editUser = (id) => {
    
        localStorage.setItem(id, JSON.stringify(userEdit));
    
        setUserList(prev =>
            prev.map(user => user.id === id ? userEdit : user)
        );
        setEditUserModal(false);
        
    }

    const deleteUser = (id) => {
        localStorage.removeItem(id);
        setUserList(prev => prev.filter(user=> user.id !== id));
        alert('user is deleted')
        setStatus(true);
    }

  return (
    <>
     <Container className='mt-5 p-2'>
            <Row>
                <Col className='col-md-12'>
                    <h1>This is To Do List page</h1>   
                    <br/>
                    <Button variant='primary' onClick={addUserModalShow}>Add New User</Button>
                    <br/>
                    <table style={{width: '100%'}} className='table table-striped bordered' >
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userList.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.role}</td>
                                    <td><Badge variant="bg-dark">{status ? "Deleted" : "Not Deleted"}</Badge></td>
                                    <td><Button variant="primary" onClick={() => openEditUser(user.id)}>Edit</Button></td>
                                    <td><Button variant="danger" onClick={()=> deleteUser(user.id) }>Delete</Button></td>
                                </tr> 
                            ))}
                             
                        </tbody>
                    </table>


                    <Modal show={addUserShow} onHide={addUserModalClose}>
                        <Modal.Header closeButton>
                            <Modal.Title>Add New User</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <p>Please add new user from the below form:</p>
                            <form id="addNewUser">
                                <FloatingLabel  label="ID" className='mb-3'>
                                    <Form.Control type="text" id="id" name="id" onChange={handleChange}/>
                                </FloatingLabel>
                                <FloatingLabel  label="name" className='mb-3'>
                                    <Form.Control type="text" id="name" name="name"  onChange={handleChange}/>
                                </FloatingLabel>
                                <FloatingLabel  label="role" className='mb-3'>
                                    <Form.Control type="text" id="role" name="role"  onChange={handleChange}/>
                                </FloatingLabel>
                            </form>

                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="primary" onClick={addUser}>Add User</Button>
                        </Modal.Footer>
                    </Modal>

                    <Modal show={editUserShow} onHide={editUserModalClose}>
                        <Modal.Header closeButton>
                            <Modal.Title>Update User</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <p>Please use below form to update the current selected user:</p>
                            <form id="myedit">
                                <FloatingLabel  label="ID" className='mb-3'>
                                    <Form.Control type="text" id="id" name="id" value={userEdit.id} readOnly/>
                                </FloatingLabel>
                                <FloatingLabel label="name" className='mb-3'>
                                    <Form.Control type="text" id="name" name="name" value={userEdit.name} onChange={(e) => setUserEdit(prev => ({...prev, name: e.target.value}))}/>
                                </FloatingLabel>
                                <FloatingLabel label="role" className='mb-3'>
                                    <Form.Control type="text" id="role" name="role" value={userEdit.role}  onChange={(e) => setUserEdit(prev => ({...prev, role: e.target.value}))}/>
                                </FloatingLabel>
                            </form>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="primary" onClick={() => editUser(userEdit.id)}>Update User</Button>
                        </Modal.Footer>

                    </Modal>


                </Col>
            </Row>
        </Container>
    </>
  )
}

export default TodoList