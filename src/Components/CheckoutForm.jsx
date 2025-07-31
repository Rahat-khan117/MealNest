import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import { valueContext } from "../Layout/MainLayout";
import { useNavigate } from "react-router";

const CheckoutForm = ({ users, cards, badge }) => {
  const navigate = useNavigate();

  const { userN } = useContext(valueContext);

  const machUser = users.find((user) => user.email === userN.email);

  const card = cards.find((card) => card.badge === badge);
  const price = card.price;

  const [error, setError] = useState("");
  const [payment, setPayment] = useState("");

  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    const card = elements.getElement(CardElement);

    if (!card) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      setPayment("");
      setError(error.message);
    } else {
      setError("");
      setPayment("Payment Successful !!");
      Swal.fire({
        title: "Success!",
        text: "Your Payment successful.",
        icon: "success",
        confirmButtonText: "OK",
      });

      console.log("paymentMethod", paymentMethod);

      fetch(
        `https://server-side-12-zq63.onrender.com/users/${machUser.email}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            badge: `${badge}`,
          }),
        }
      )
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
        });
      setTimeout(() => {
        navigate("/");
        Swal.fire({
        title: "Success!",
        text: `You Are our new ${badge} member`,
        icon: "success",
        confirmButtonText: "OK",
      });
      }, 5000);
    }
  };

  return (
    <div className="px-3">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md mx-auto p-6 bg-white rounded-xl shadow mt-16 "
      >
        <CardElement></CardElement>
        <button
          type="submit"
          disabled={!stripe}
          className="btn bg-green-600 text-white w-full"
        >
          pay {price} $
        </button>
        {error && <p className="text-red-500">{error}</p>}
        {payment && <p className="text-green-500">{payment}</p>}
      </form>
    </div>
  );
};

export default CheckoutForm;
