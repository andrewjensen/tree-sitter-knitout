package tree_sitter_knitout_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_knitout "github.com/tree-sitter/tree-sitter-knitout/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_knitout.Language())
	if language == nil {
		t.Errorf("Error loading Knitout grammar")
	}
}
