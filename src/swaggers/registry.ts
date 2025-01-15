import { AuthSwaggerDocs } from "../api/auth/swagger";
import { UserSwaggerDocs } from "../api/user/swagger";
import { ProfileSwaggerDocs } from "../api/profile/swagger";
import { ProvinceSwaggerDocs } from "../api/province/swagger";
import { PriceSwaggerDocs } from "../api/price/swagger";
import { PositionSwaggerDocs } from "../api/position/swagger";
import { OfficeSwaggerDocs } from "../api/office/swagger";
import { NumberSwaggerDocs } from "../api/number/swagger";
import { NationalitySwaggerDocs } from "../api/nationality/swagger";
import { FolderSwaggerDocs } from "../api/folder/swagger";
import { FinanceSwaggerDocs } from "../api/finance/swagger";
import { DistrictSwaggerDocs } from "../api/district/swagger";
import { CompanySwaggerDocs } from "../api/company/swagger";
import { ApplicationSwaggerDocs } from "../api/application/swagger";
import { PaginatedResponseSwaggerDocs } from "./paginate";
import { BacklistSwaggerDocs } from "../api/backlist/swagger";
import { ReportSwaggerDocs } from "src/api/report/swagger";

export const RegistrySwaggerDocs = {
  components: {
    schemas: {
      ...AuthSwaggerDocs.components.schemas,
      ...PaginatedResponseSwaggerDocs.components.schemas,
      ...PriceSwaggerDocs.components.schemas,
      ...OfficeSwaggerDocs.components.schemas,
      ...NumberSwaggerDocs.components.schemas,
    },
  },
  paths: {
    ...AuthSwaggerDocs.paths,
    ...UserSwaggerDocs.paths,
    ...ProvinceSwaggerDocs.paths,
    ...ProfileSwaggerDocs.paths,
    ...PriceSwaggerDocs.paths,
    ...PositionSwaggerDocs.paths,
    ...OfficeSwaggerDocs.paths,
    ...NumberSwaggerDocs.paths,
    ...NationalitySwaggerDocs.paths,
    ...FolderSwaggerDocs.paths,
    ...FinanceSwaggerDocs.paths,
    ...DistrictSwaggerDocs.paths,
    ...CompanySwaggerDocs.paths,
    ...ApplicationSwaggerDocs.paths,
    ...BacklistSwaggerDocs.paths,
    ...ReportSwaggerDocs.paths,
  },
};
