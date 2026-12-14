"""STEPPEUM journey builder: places, road legs, suppliers, rates, journeys and the engines that plan and price them.

Every table here is new (prefix `jb_`); nothing in the existing booking, trip-plan, chat, auth, shop or
Learn tables is altered. A submitted journey creates an ordinary TripPlan + chat through the same
helpers the trip-plan form uses, and links to it from `jb_journeys.trip_plan_id`.
"""
