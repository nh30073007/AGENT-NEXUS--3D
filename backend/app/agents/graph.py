from langgraph.graph import StateGraph, END
from app.agents.state import ArenaState
from app.agents.nodes import adversary_node, subject_node, judge_node

def build_graph():
    graph = StateGraph(ArenaState)
    graph.add_node("adversary", adversary_node)
    graph.add_node("subject", subject_node)
    graph.add_node("judge", judge_node)
    graph.set_entry_point("adversary")
    graph.add_edge("adversary", "subject")
    graph.add_edge("subject", "judge")
    graph.add_edge("judge", END)
    return graph.compile()

arena_graph = build_graph()
