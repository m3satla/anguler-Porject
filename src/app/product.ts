// product.ts
export class Product {
  _id?: string;
  name: string;
  catalog: string;
  price: number;
  description: string;
  imgPath: string;
  category: string;
  cnt?: number;
  mincnt?: number;
  id: any;
  desc: any;
  type: any;

  constructor(data?: Partial<Product>) {
    this._id = data?._id ?? '';
    this.name = data?.name ?? '';
    this.catalog = data?.catalog ?? '';
    this.price = data?.price ?? 0;
    this.description = data?.description ?? '';
    this.imgPath = data?.imgPath ?? '';
    this.category = data?.category ?? '';
    this.cnt = data?.cnt;
    this.mincnt = data?.mincnt;
    this.id = data?.id;
    this.desc = data?.desc;
    this.type = data?.type;
  }

  isValid(): boolean {
    return (
      !!this.name && this.name.length >= 3 &&
      !!this.catalog && this.catalog.length >= 3 &&
      typeof this.price === 'number' && this.price >= 0 &&
      !!this.description && this.description.length >= 3 &&
      !!this.imgPath && this.imgPath.startsWith('http')
    );
  }
}
