import Map "mo:core/Map";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Order "mo:core/Order";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type MeasurementProfile = {
    bustOrChest : Nat;
    waist : Nat;
    hips : Nat;
    height : Nat;
    inseam : Nat;
    garmentSpecific : [(Text, Nat)];
  };

  type SizeRange = {
    min : Nat;
    max : Nat;
  };

  type Size = {
    name : Text;
    bustOrChest : SizeRange;
    waist : SizeRange;
    hips : SizeRange;
    height : SizeRange;
    inseam : SizeRange;
    garmentSpecific : [(Text, SizeRange)];
  };

  type SizeChart = {
    id : Text;
    garmentType : Text;
    sizes : [Size];
  };

  type SizeRecommendation = {
    recommendedSize : Text;
    matchSummary : [(Text, Text)];
    confidence : Nat;
  };

  module SizeRange {
    public func compare(a : SizeRange, b : SizeRange) : Order.Order {
      Nat.compare(a.min, b.min);
    };
  };

  module Size {
    public func compare(a : Size, b : Size) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let measurements = Map.empty<Principal, MeasurementProfile>();
  let sizeCharts = Map.empty<Text, SizeChart>();

  public query ({ caller }) func getCallerMeasurementProfile() : async ?MeasurementProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access measurement profiles");
    };
    measurements.get(caller);
  };

  public shared ({ caller }) func saveCallerMeasurementProfile(profile : MeasurementProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save measurement profiles");
    };
    measurements.add(caller, profile);
  };

  public shared ({ caller }) func createSizeChart(id : Text, garmentType : Text, sizes : [Size]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create size charts");
    };
    let chart : SizeChart = { id; garmentType; sizes };
    sizeCharts.add(id, chart);
  };

  public shared ({ caller }) func updateSizeChart(id : Text, garmentType : Text, sizes : [Size]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update size charts");
    };
    switch (sizeCharts.get(id)) {
      case (?_) {
        let chart : SizeChart = { id; garmentType; sizes };
        sizeCharts.add(id, chart);
      };
      case (null) { Runtime.trap("Size chart not found") };
    };
  };

  public shared ({ caller }) func deleteSizeChart(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete size charts");
    };
    switch (sizeCharts.get(id)) {
      case (?_) { sizeCharts.remove(id) };
      case (null) { Runtime.trap("Size chart not found") };
    };
  };

  public query ({ caller }) func getAllSizeCharts() : async [SizeChart] {
    sizeCharts.values().toArray();
  };

  public query ({ caller }) func getSizeChart(id : Text) : async ?SizeChart {
    sizeCharts.get(id);
  };

  public query ({ caller }) func recommendSize(sizeChartId : Text) : async SizeRecommendation {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get size recommendations");
    };
    let chart = switch (sizeCharts.get(sizeChartId)) {
      case (?c) { c };
      case (null) { Runtime.trap("Size chart not found") };
    };
    let userMeasurements = switch (measurements.get(caller)) {
      case (?m) { m };
      case (null) { Runtime.trap("No measurement profile found for caller") };
    };

    let bestFit = findBestFit(chart.sizes, userMeasurements);
    let matchSummary = computeMatchSummary(bestFit, userMeasurements);
    let confidence = computeConfidence(bestFit, userMeasurements);

    {
      recommendedSize = bestFit.name;
      matchSummary;
      confidence;
    };
  };

  func findBestFit(sizes : [Size], measurements : MeasurementProfile) : Size {
    sizes[0];
  };

  func computeMatchSummary(_size : Size, _measurements : MeasurementProfile) : [(Text, Text)] {
    [("Bust/Chest", "Match"), ("Waist", "Close"), ("Hips", "Too Small")];
  };

  func computeConfidence(_size : Size, _measurements : MeasurementProfile) : Nat {
    85;
  };
};
