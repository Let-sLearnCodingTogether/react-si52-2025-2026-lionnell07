import { useState, type ChangeEvent, type FormEvent } from "react"
import { Button, Form, FormControl } from "react-bootstrap"
import { Link } from "react-router"
import ApiClient from "../../utils/ApiClient"

interface FormMovie {
    judul : string,
    tahunRilis : string,
    sutradara : string
}

function AddMovie() {
    const [form, setForm] = useState <FormMovie> ({
        judul : "",
        tahunRilis : "",
        sutradara : ""
    })

    const handleInputChange = (event : ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target

        setForm({
            ...form,
            [name] : value
        })
    }

    const handleSubmit = async (event : FormEvent<HTMLFormElement>) =>{
        event.preventDefault();
        try {
            const response = await ApiClient.post('/movies',form)
            console.log(response);

        } catch (error) {
            console.log(error);
        }
    }

    return <div className="container mx-auto">
        <div className="d-flex justify-content-between-mb-3">
        <h4>Add Movie page</h4>
        <Link to="/list-movies" className="btn btn-primary">List Movie</Link>
    </div>
    <div>
        <Form onSubmit= {handleSubmit}>
            <Form.Group className="mb-3"controlId="formJudul">
            <Form.Label>Judul</Form.Label>
            <FormControl 
             value={form.judul}
             onChange={handleInputChange}
             name="judul"
             type="text" 
             placeholder="Judul Film"/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formTahunRilis">
            <Form.Label>Tahun Rilis</Form.Label>
            <FormControl 
             value={form.tahunRilis}
             onChange={handleInputChange}
             name="tahunRilis"
             type="text" 
             placeholder="Tahun Rilis"/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formSutradara">
            <Form.Label>Sutradara</Form.Label>
            <FormControl 
             value={form.sutradara}
             onChange={handleInputChange}
             name="sutradara"
             type="text" 
             placeholder="Nama Sutradara"/>
            </Form.Group>

            <Button type="submit" variant="primary">
                simpan
            </Button>
        </Form>
    </div>
</div>
}
export default AddMovie