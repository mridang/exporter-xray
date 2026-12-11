.PHONY: clean

# Removes regenerable dependency and build output in this directory only.
clean:
	rm -rf node_modules dist build target coverage .next .open-next
