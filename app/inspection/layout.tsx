import { Children } from "react";

type InspectionLayoutPageProps = {
  children?: React.ReactNode;
};

function InspectionLayoutPage({
  children
}: InspectionLayoutPageProps) {
  
  return (
    <div>
      {children}
    </div>
  );
}

export default InspectionLayoutPage;