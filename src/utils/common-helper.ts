import { MetadataType } from "../schemas/common.schema";

export interface ICommonHelper {
  build_metadata: (attr: {
    page: number;
    total_count: number;
    size: number;
  }) => MetadataType;
}
/**
 * Build Metadata Payload
 */

const commonHelper: ICommonHelper = {
  build_metadata({ total_count: totalCount, page, size }) {
    const metadata: MetadataType = {
      total_page: 0,
      total_count: 0,
      current_page: 0,
      current_size: 0,
    };
    if (size !== 0 || page !== 0) {
      const totalPage = Math.ceil(totalCount / size);
      metadata.total_page = totalPage;
      metadata.total_count = totalCount;
      metadata.current_size = size;
      metadata.current_page = page;
    }
    return metadata;
  },
};

export default commonHelper;
