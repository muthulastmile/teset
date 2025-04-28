// import React from 'react'

import { Modal } from "antd";
import { DiscoveryPlan } from "../pricing/plans/DiscoveryPlan";
import { PayAsYouGoPlan } from "../pricing/plans/PayAsYouGoPlan";
import { StudioPlan } from "../pricing/plans/StudioPlan";

const PricingModal = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  return (
    <Modal
      title="Choose your Pricing Plan"
      centered
      open={open}
      onOk={() => setOpen(false)}
      onCancel={() => setOpen(false)}
      width={1000}
      footer={null}
      className="!w-[90%]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 relative w-full">
        <PayAsYouGoPlan isSmall={true} />
        <DiscoveryPlan isSmall={true} />
        <StudioPlan isSmall={true} />
      </div>
    </Modal>
  );
};

export default PricingModal;
