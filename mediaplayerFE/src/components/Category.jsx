import { useState } from 'react';
import { useEffect } from 'react';
import { getVideoDetailsById, updateCategory } from '../services/allApi';
import { addCategory, getAllCategories } from '../services/allApi';
import { deleteCategory } from '../services/allApi';
//
import { toast } from 'react-toastify';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';



function Category() {

    const [show, setShow] = useState(false);                // Set - Open , Close Modal
    const [CategoryName, setCategoryName] = useState("")    // Set Category Name

    const [categories, setCategories] = useState([]);

    const handleClose = () => {                             // Close Modal
        setShow(false)
        setCategoryName("")
    }

    const handleShow = () => setShow(true);                 // Open Modal         

    const handleAddCategory = async () => {                 // Write to DB

        if (!CategoryName) {
            toast.warning("Please fill the category name")
        }
        else {
            const body = {
                categoryName: CategoryName,
                allVideos: []
            }
            const response = await addCategory(body);
            console.log("categroy response"); console.log(response)

            if (response.status === 201) {
                toast.success(`${CategoryName} successfully saved`)
            }
            handleClose()
            getCategories()
        }
    }

    const getCategories = async () => {                       // Read from DB - get & set category
        const response = await getAllCategories()
        console.log("Categories"); console.log(response);

        const { data } = response;
        setCategories(data)
    }

    const deleteCategoryFn = async (id) => {                 // Delete from DB
       if (!window.confirm("Are you sure you want to delete this category?")) return;
        
       const response = await deleteCategory(id)
       getCategories()
                                                                                                                           console.log("Delete Category Response"); console.log(response)
    }

    useEffect(() => {
        getCategories()
    }, [] )

    const dragOver = (e) => {
        e.preventDefault();
        console.log("Inside dragOver")
    }
    
    const videoDropped = async(e,id) => {          
                                                   // Extract videoId from dataTransfer object
    const vId = e.dataTransfer.getData('videoId');        
                                                   console.log(`Video with id ${vId} is dropped in Category with Id ${id}`)
                                                   // Fetch video details from DB using id
    const result = await getVideoDetailsById(vId)
                                                   // Destructure response          
    const { data } = result;                           console.log("Video Details : "); console.log(data)
    
                                                   // Acess category details fetched in state
                                                   // & copy to new variable selectCategory
    let targetCategory = categories?.find((item) => item.id === id)  
                                                   // Append newly added data to existing data
    targetCategory?.allVideos.push(data)
                                                       console.log("updated Category : "); console.log(targetCategory); 
    const appendDatatoDB = await updateCategory (id,targetCategory)

    }


    return (
        <>

            <div className='justify-content-center d-flex'>
                <div>
                    <button className='btn btn-warning px-1'
                        onClick={handleShow}>
                        ADD NEW CATEGORY
                    </button>
                </div>
            </div>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                contentClassName="bg-dark text-light"
            >

                <Modal.Header closeButton>
                    <Modal.Title><i className="fa-solid fa-list  text-warning me-3"></i>ADD CATEGORY</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form className='border border-secondary p-3 rounded' >

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            
                            <Form.Control type="email" placeholder="CATEGORY NAME" autoFocus 
                                // value={CategoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                
                                />
                        </Form.Group>

                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleAddCategory}
                        variant="primary">Add Category</Button>
                </Modal.Footer>
            </Modal>


            {
                categories?.map(

                    (item) =>
                    (
                        <div className='border border-secondary rounded p-3 m-5'
                            
                            onDragOver={(e) => dragOver(e)}             // Drag Over event
                            onDrop={(e) => videoDropped(e, item.id)}    // Dropped category ID & dropped video ID
                        >
                            <div key={item.id} className='d-flex justify-content-between align-items-center'>

                                <h6>{item.categoryName}</h6>
                                <button className='btn btn-danger'
                                    onClick={() => deleteCategoryFn(item.id)}
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </button>

                            </div>





                        </div>
                    )

                )
            }

        </>
    )

}
export default Category 
