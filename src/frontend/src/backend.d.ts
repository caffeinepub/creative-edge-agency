import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Submission {
    service: Service;
    name: string;
    email: string;
    message: string;
    phone: string;
}
export enum Service {
    metaAds = "metaAds",
    logoAndVisitingCard = "logoAndVisitingCard",
    videoEditing = "videoEditing",
    digitalPrinting = "digitalPrinting",
    brandingPromotions = "brandingPromotions",
    socialMediaCreatives = "socialMediaCreatives",
    socialMediaAccountHandling = "socialMediaAccountHandling",
    bannersPosters = "bannersPosters",
    thumbnailDesign = "thumbnailDesign"
}
export interface backendInterface {
    getAllSubmissions(): Promise<Array<Submission>>;
    getSubmission(id: string): Promise<Submission>;
    submitForm(id: string, submission: Submission): Promise<void>;
}
