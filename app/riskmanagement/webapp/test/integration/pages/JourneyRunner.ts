import JourneyRunner from "sap/fe/test/JourneyRunner";
import ListReport from "sap/fe/test/ListReport";
import ObjectPage from "sap/fe/test/ObjectPage";
import CustomRisksList from "./RisksList";
import CustomRisksObjectPage from "./RisksObjectPage";

const runner = new JourneyRunner({
    launchUrl: sap.ui.require.toUrl("riskmanagement") + "/test/flp.html#app-preview",
    pages: {
        onTheRisksList: new ListReport(
            {
                appId: "riskmanagement",
                componentId: "RisksList",
                entitySet: "",
                contextPath: "/Risks"
            },
            CustomRisksList
        ),
        onTheRisksObjectPage: new ObjectPage(
            {
                appId: "riskmanagement",
                componentId: "RisksObjectPage",
                entitySet: "",
                contextPath: "/Risks"
            },
            CustomRisksObjectPage
        )
    },
    async: true
});

export default runner;
