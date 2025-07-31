import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import CheckoutForm from '../Components/CheckoutForm';
import { useLoaderData, useParams } from 'react-router';

const stripePromise = loadStripe('pk_test_51Rqi8rP4IaBtRdYye4ypzbuBtKWuz7PmQ1b8QxsKm316vm9Yb34EelnfoxnUACQ03W0oXhMGqJjxro5hGTTnBeXz00mp8Be6J9');

const CashOut = () => {
    const {users,cards} =useLoaderData();
    const {badge} = useParams();
    return (
        <Elements stripe={stripePromise}>
           <CheckoutForm users={users} cards={cards} badge={badge}></CheckoutForm>
        </Elements>
    );
};

export default CashOut;