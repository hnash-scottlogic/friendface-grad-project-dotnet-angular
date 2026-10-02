# General AI Approach

## Overview

This is meant as a learning exercise so the plan is to not use AI for code generation or anything that would inhibit your learning. However AI can be a useful tool for learning when used correctly, we have gathered our current approach to try and leverage it within this file. The first thing is there is a SKILL in place that should stop most attempts at trying to write direct code, this isn't there to stop you, this is your learning and if you think it's for the best I'm sure you can easily outmanevour it but it should hopefully stop you from forgetting to change agents.

The main two things we provide are a pair of agents: "Tutor" and "Rubber Duck" which are there for when you get stuck and are looking for some extra help. To use them change your agent, it will likely start off as either "Agent", "Ask" or "Plan" and might refresh on a restart.

## Tutor Agent

The tutor agent is a tool that will answer whatever question is posed at it by explanining the concepts behind it and providing some pseudo code that you should then be able to follow as a rough framework towards a more complete answer. It should avoid providing exact specifics to your code but will try to provide specific context around the wider issue you might be facing.

This should be used sparingly as the frustration of struggling to a solution is often the best method of learning as annoying as that is. Treat this as a similar level to going to your mentor for help, if your mentor or another grad is available they will generally be able to provide better support than this will.

## Rubber Duck Agent

This rubber duck agent will attempt to just provide an easier question that when reasoned around will allow for more incremental progress and thus should hopefully function similar to a rubber duck in some aspects. Sometimes the questions it provide will make the answer more obvious than it needs to or can lead you to rabbit holing quite easily so be careful about over relying on this for your learning.

This should be used sparingly as the frustration of struggling to a solution is often the best method of learning as annoying as that is. Treat this as a similar level to going to your mentor for help, if your mentor or another grad is available they will generally be able to provide better support than this will.