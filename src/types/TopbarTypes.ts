export type TopbarProps = {
  title: string;
  subtitle: string;
  month?: string;
  onPreviousMonth?: () => void;
  onNextMonth?: () => void;
  showMonthSelector?: boolean;
  showExportButton?: boolean;
  exportDisabled?: boolean;
};