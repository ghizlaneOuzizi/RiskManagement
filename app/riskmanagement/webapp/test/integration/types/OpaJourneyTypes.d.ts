import type Opa5 from "sap/ui/test/Opa5";
import type { actions as ListReportActions, assertions as ListReportAssertions } from "sap/fe/test/ListReport";
import type { actions as ObjectPageActions, assertions as ObjectPageAssertions } from "sap/fe/test/ObjectPage";
import type { actions as TemplatePageActions, assertions as TemplatePageAssertions } from "sap/fe/test/TemplatePage";
import type Shell from "sap/fe/test/Shell";
import type BaseArrangements from "sap/fe/test/BaseArrangements";
import type { actions as RisksListCustomActions, assertions as RisksListCustomAssertions } from "../pages/RisksList";
import type { actions as RisksObjectPageCustomActions, assertions as RisksObjectPageCustomAssertions } from "../pages/RisksObjectPage";

export type Given = Opa5 & BaseArrangements & {
    iTearDownMyApp: () => Given;
    iStartMyApp: (sAppHash?: string, mInUrlParameters?: object) => Given;
    and: Given;
};

export type When = Opa5 & BaseArrangements & {
    onTheRisksList: Opa5 & ListReportActions & TemplatePageActions & typeof RisksListCustomActions;
    onTheRisksObjectPage: Opa5 & ObjectPageActions & TemplatePageActions & typeof RisksObjectPageCustomActions;
    onTheShell: Shell;
};

export type Then = Opa5 & BaseArrangements & {
    onTheRisksList: Opa5 & ListReportAssertions & TemplatePageAssertions & typeof RisksListCustomAssertions;
    onTheRisksObjectPage: Opa5 & ObjectPageAssertions & TemplatePageAssertions & typeof RisksObjectPageCustomAssertions;
    onTheShell: Shell;
};
