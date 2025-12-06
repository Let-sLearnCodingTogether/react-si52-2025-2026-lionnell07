import { useState, type ChangeEvent, type FormEvent } from "react";
import { NavLink } from "react-router";
import { Form, Button } from "react-bootstrap";
import ApiClient from "../../../../utils/ApiClient";

type SignUpForm = {
  username: string;
  email: string;
  password: string;
};

function SignUp() {
  const [form, setForm] = useState<SignUpForm>({
    username: "",
    email: "",
    password: "",
  });

  const onHandleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const response = await ApiClient.post("/signup", form);
      console.log(response.data);
      
    } catch (error) {
      console.log(error);
      
    }
  };

  return (
    <div className="container mx-auto">
      <h4>SIGN UP</h4>

      <Form onSubmit={onSubmit}>
        <Form.Group className="mb-3" controlId="formUsername">
          <Form.Label>Username</Form.Label>
          <Form.Control
            value={form.username}
            name="username"
            type="text"
            placeholder="username"
            onChange={onHandleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            value={form.email}
            name="email"
            type="email"
            placeholder="email address"
            onChange={onHandleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            value={form.password}
            name="password"
            type="password"
            placeholder="enter password"
            onChange={onHandleChange}
          />
        </Form.Group>

        <Button type="submit" variant="primary" className="mt-3 w-100">
          Sign Up
        </Button>

        <NavLink to="/signin" className="d-block mt-2">
          Sign in
        </NavLink>
      </Form>
    </div>
  );
}

export default SignUp;
