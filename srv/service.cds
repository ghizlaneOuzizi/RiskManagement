using { RiskManagement as my } from '../db/schema.cds';
using { API_BUSINESS_PARTNER as ext } from '../srv/external/API_BUSINESS_PARTNER.cds';

@path : '/service/RiskManagementService'
service RiskManagementService
{
    @cds.redirection.target
    @odata.draft.enabled
    @restrict: [
        { grant: 'READ', to: 'Viewer' },
        { grant: ['READ','WRITE'], to: 'Manager' },
        { grant: '*', to: 'Admin' }
    ]
    entity Risks as
        projection on my.Risks;

    @cds.redirection.target
    @odata.draft.enabled
    entity Mitigations as
        projection on my.Mitigations;
    @readonly
    entity LocalCustomers as projection on ext.A_BusinessPartner {
        key BusinessPartner,
        Customer,
        Supplier,
        BusinessPartnerCategory,
        BusinessPartnerFullName,
        BusinessPartnerIsBlocked
    }
}

annotate RiskManagementService with @requires :
[
    'authenticated-user'
];
