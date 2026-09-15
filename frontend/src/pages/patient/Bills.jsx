import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Receipt } from "lucide-react";
import { getPatientBills } from "../../api/patient";
import { createPaymentOrder, verifyPayment } from "../../api/billing";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState(null);

  const load = () => {
    setLoading(true);
    getPatientBills()
      .then((res) => setBills(res.data.bills || res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handlePay = async (bill) => {
    setPayingId(bill._id);
    try {
      const ok = await loadRazorpayScript();
      if (!ok) {
        toast.error("Could not load payment gateway. Check your connection.");
        return;
      }

      const { data } = await createPaymentOrder(bill._id);

      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Arogyata Hospital",
        description: "Bill Payment",
        order_id: data.order.id,
        handler: async (response) => {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              billId: bill._id,
            });
            toast.success("Payment successful");
            load();
          } catch (err) {
            toast.error(err.response?.data?.message || "Payment verification failed");
          }
        },
        theme: { color: "#1F5F5B" },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not initiate payment");
    } finally {
      setPayingId(null);
    }
  };

  return (
    <div>
      <PageHeader title="Bills & Payments" subtitle="View and pay your outstanding bills" />
      <Card>
        {loading ? (
          <Loader />
        ) : bills.length === 0 ? (
          <EmptyState icon={Receipt} title="No bills yet" />
        ) : (
          <Table columns={["Bill date", "Amount", "Status", "Action"]}>
            {bills.map((bill) => (
              <tr key={bill._id}>
                <td className="py-3 pr-4">{new Date(bill.createdAt).toLocaleDateString()}</td>
                <td className="py-3 pr-4 font-semibold">₹{bill.amount}</td>
                <td className="py-3 pr-4">
                  <Badge status={bill.status} />
                </td>
                <td className="py-3 pr-4">
                  {bill.status !== "paid" && (
                    <Button
                      variant="secondary"
                      className="!px-3 !py-1.5 text-xs"
                      loading={payingId === bill._id}
                      onClick={() => handlePay(bill)}
                    >
                      Pay now
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
