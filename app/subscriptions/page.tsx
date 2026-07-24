import React from 'react';
import { PricingTable } from "@clerk/nextjs";

const SubscriptionsPage = () => {
    return (
        <main className="clerk-subscriptions">
            <h1 className="page-title">Choose Your Plan</h1>
            <p className="page-description">Unlock more features and explore deeper</p>

            <div className="clerk-pricing-table-wrapper mt-10">
                <PricingTable />
            </div>
        </main>
    );
};

export default SubscriptionsPage;
