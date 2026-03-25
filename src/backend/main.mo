import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type Service =
    {
      #socialMediaCreatives;
      #videoEditing;
      #logoAndVisitingCard;
      #thumbnailDesign;
      #bannersPosters;
      #metaAds;
      #socialMediaAccountHandling;
      #brandingPromotions;
      #digitalPrinting;
    };

  type Submission = {
    name : Text;
    email : Text;
    phone : Text;
    service : Service;
    message : Text;
  };

  module Submission {
    public func compare(submission1 : Submission, submission2 : Submission) : {
      #less;
      #equal;
      #greater;
    } {
      Text.compare(submission1.email, submission2.email);
    };
  };

  let submissions = Map.empty<Text, Submission>();

  public shared ({ caller }) func submitForm(id : Text, submission : Submission) : async () {
    if (submissions.containsKey(id)) { Runtime.trap("Submission already exists") };
    submissions.add(id, submission);
  };

  public query ({ caller }) func getSubmission(id : Text) : async Submission {
    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Submission not found") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray().sort();
  };
};
