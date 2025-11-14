import { StatusBadge } from "@/components/custom/StatusBadge";

export function PaymentTableExampleWithDots() {
  return (
    <div className="space-y-4 rounded-lg bg-black p-8 text-white">
      {/* Row 1 */}
      <div className="flex justify-between border-b border-gray-700 pb-4">
        <StatusBadge status="success">Paid</StatusBadge>
        <StatusBadge status="info">In Review</StatusBadge>
      </div>

      {/* Row 2 */}
      <div className="flex justify-between border-b border-gray-700 pb-4">
        <StatusBadge status="success">Paid</StatusBadge>
        <StatusBadge status="success">Approved</StatusBadge>
      </div>
      
      {/* Row 3 */}
      <div className="flex justify-between border-b border-gray-700 pb-4">
        <StatusBadge status="success">Paid</StatusBadge>
        <StatusBadge status="warning">Denied</StatusBadge>
      </div>

      {/* Row 4 */}
      <div className="flex justify-between border-b border-gray-700 pb-4">
        <StatusBadge status="warning">Pending Payment</StatusBadge>
        <StatusBadge status="info">Renewal Review</StatusBadge>
      </div>

      {/* Row 5 */}
      <div className="flex justify-between border-b border-gray-700 pb-4">
        <StatusBadge status="success">Paid</StatusBadge>
        <StatusBadge status="action">Info Requested</StatusBadge>
      </div>

      {/* Row 6 */}
      <div className="flex justify-between">
        <StatusBadge status="warning">Pending Payment</StatusBadge>
        <StatusBadge status="error">Expired</StatusBadge>
      </div>
    </div>
  );
}

export default function pageComponent(){
  return <PaymentTableExampleWithDots />;
}